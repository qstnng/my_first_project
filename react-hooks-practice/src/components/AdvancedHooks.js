import React, { useReducer, useContext, useCallback, useMemo, useRef, useState, useEffect } from 'react';

// Общие стили для всего раздела
const styles = {
    section: { backgroundColor: '#fff', padding: '2rem', borderRadius: '16px', marginBottom: '2rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' },
    card: { border: '1px solid #e2e8f0', padding: '20px', margin: '15px 0', borderRadius: '12px', background: '#f8fafc' },
    btn: { backgroundColor: '#7f9ee7', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', margin: '4px', fontSize: '14px', transition: '0.2s' },
    btnRed: { backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', margin: '4px', fontSize: '14px' },
    input: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', margin: '4px', fontSize: '14px' },
    h2: { borderBottom: '2px solid #7f9ee7', paddingBottom: '10px', color: '#0f172a' },
    h3: { color: '#334155', marginTop: '20px' }
};

const ThemeContext = React.createContext();

function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM':
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
                    )
                };
            }
            return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
        case 'REMOVE_ITEM':
            return { ...state, items: state.items.filter(item => item.id !== action.payload) };
        case 'UPDATE_QUANTITY':
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
                )
            };
        case 'CLEAR_CART':
            return { items: [] };
        default:
            return state;
    }
}

function ShoppingCart() {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

    const addItem = (item) => dispatch({ type: 'ADD_ITEM', payload: item });
    const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id });
    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) removeItem(id);
        else dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    };

    const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const sampleItems = [
        { id: 1, name: 'Товар 1', price: 100 },
        { id: 2, name: 'Товар 2', price: 200 },
        { id: 3, name: 'Товар 3', price: 300 }
    ];

    return (
        <div style={styles.card}>
            <h3>Корзина покупок</h3>
            <div>
                <h4>Добавить товары:</h4>
                {sampleItems.map(item => (
                    <button key={item.id} style={styles.btn} onClick={() => addItem(item)}>Добавить {item.name}</button>
                ))}
            </div>
            <div>
                <h4>Товары в корзине:</h4>
                {state.items.length === 0 ? <p style={{color: '#64748b'}}>Корзина пуста</p> : state.items.map(item => (
                    <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '8px 0', background: '#fff', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                        <span style={{ minWidth: '80px', fontWeight: 'bold' }}>{item.name}</span>
                        <span style={{ color: '#10b981' }}>${item.price}</span>
                        <button style={styles.btn} onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                        <button style={styles.btn} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        <button style={styles.btnRed} onClick={() => removeItem(item.id)}>Удалить</button>
                    </div>
                ))}
            </div>
            <div style={{ marginTop: '15px', fontSize: '18px', fontWeight: 'bold' }}>Общая сумма: ${total}</div>
            <button style={styles.btnRed} onClick={() => dispatch({ type: 'CLEAR_CART' })}>Очистить корзину</button>
        </div>
    );
}

function stopwatchReducer(state, action) {
    switch (action.type) {
        case 'START': return { ...state, isRunning: true };
        case 'STOP': return { ...state, isRunning: false };
        case 'RESET': return { isRunning: false, time: 0, laps: [] };
        case 'TICK': return { ...state, time: state.time + 1 };
        case 'LAP': return { ...state, laps: [...state.laps, state.time] };
        default: return state;
    }
}

function Stopwatch() {
    const [state, dispatch] = useReducer(stopwatchReducer, { isRunning: false, time: 0, laps: [] });

    useEffect(() => {
        let interval;
        if (state.isRunning) {
            interval = setInterval(() => dispatch({ type: 'TICK' }), 1000);
        }
        return () => clearInterval(interval);
    }, [state.isRunning]);

    return (
        <div style={styles.card}>
            <h3>Секундомер: {state.time} сек.</h3>
            <button style={styles.btn} onClick={() => dispatch({ type: state.isRunning ? 'STOP' : 'START' })}>
                {state.isRunning ? 'Стоп' : 'Старт'}
            </button>
            <button style={styles.btn} onClick={() => dispatch({ type: 'RESET' })}>Сброс</button>
            <button style={styles.btn} onClick={() => dispatch({ type: 'LAP' })}>Круг</button>
            {state.laps.length > 0 && (
                <div>
                    <h4>Круги:</h4>
                    <ul style={{ paddingLeft: '20px', color: '#475569' }}>
                        {state.laps.map((lap, index) => (
                            <li key={index}>Круг {index + 1}: {lap} сек.</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

function ThemeToggle() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <div style={{ ...styles.card, background: theme === 'dark' ? '#1e293b' : '#f8fafc', color: theme === 'dark' ? '#fff' : '#000', transition: '0.3s' }}>
            <h3>Тема: {theme}</h3>
            <button style={styles.btn} onClick={toggleTheme}>Переключить тему</button>
        </div>
    );
}

function ExpensiveCalculation() {
    const [number, setNumber] = useState(1);
    const [renderCount, setRenderCount] = useState(0);

    const expensiveResult = useMemo(() => {
        console.log('Выполняются сложные вычисления...');
        let result = 0;
        for (let i = 0; i < 1000000; i++) {
            result += number;
        }
        return result;
    }, [number]);

    useEffect(() => {
        setRenderCount(prev => prev + 1);
    });

    return (
        <div style={styles.card}>
            <h3>Сложные вычисления</h3>
            <div>Число: {number}</div>
            <div>Результат: {expensiveResult}</div>
            <div>Количество рендеров: {renderCount}</div>
            <button style={styles.btn} onClick={() => setNumber(prev => prev + 1)}>Увеличить число</button>
        </div>
    );
}

function FocusInput() {
    const inputRef = useRef(null);
    const focusInput = () => inputRef.current.focus();
    return (
        <div style={styles.card}>
            <h3>Фокус на input</h3>
            <input style={styles.input} ref={inputRef} placeholder="Нажмите кнопку для фокуса" />
            <button style={styles.btn} onClick={focusInput}>Фокус на input</button>
        </div>
    );
}

function PreviousValue() {
    const [value, setValue] = useState('');
    const previousValue = useRef('');

    useEffect(() => {
        previousValue.current = value;
    }, [value]);

    return (
        <div style={styles.card}>
            <h3>Текущее и предыдущее значение</h3>
            <input style={styles.input} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Введите текст" />
            <div style={{ marginTop: '10px' }}>
                <div>Текущее: {value}</div>
                <div style={{ color: '#64748b' }}>Предыдущее: {previousValue.current}</div>
            </div>
        </div>
    );
}

function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');
    const toggleTheme = useCallback(() => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    }, []);

    const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function AdvancedHooks() {
    return (
        <ThemeProvider>
            <div style={styles.section}>
                <h2 style={styles.h2}>Продвинутые хуки</h2>
                <h3 style={styles.h3}>Задание 3: useReducer</h3>
                <ShoppingCart />
                <Stopwatch />
                <h3 style={styles.h3}>Задание 4: useContext</h3>
                <ThemeToggle />
                <h3 style={styles.h3}>Задание 5: useCallback и useMemo</h3>
                <ExpensiveCalculation />
                <h3 style={styles.h3}>Задание 6: useRef</h3>
                <FocusInput />
                <PreviousValue />
            </div>
        </ThemeProvider>
    );
}

export default AdvancedHooks;