import React, { useState, useEffect } from 'react';

// Глобальные стили для красоты
const styles = {
    card: { border: '1px solid #e2e8f0', padding: '20px', margin: '15px 0', borderRadius: '12px', background: '#fff' },
    btn: { backgroundColor: '#7f9ee7', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', margin: '4px', fontSize: '14px', transition: '0.2s' },
    input: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', margin: '4px', fontSize: '14px', width: '100%', maxWidth: '300px', display: 'block' },
    ul: { listStyle: 'none', padding: 0 },
    li: { padding: '8px 0', borderBottom: '1px solid #f1f5f9', cursor: 'pointer' }
};

function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div style={styles.card}>
            <h3>Счетчик: {count}</h3>
            <button style={styles.btn} onClick={() => setCount(count + 1)}>+1</button>
            <button style={styles.btn} onClick={() => setCount(count - 1)}>-1</button>
            <button style={styles.btn} onClick={() => setCount(0)}>Сброс</button>
        </div>
    );
}

function UserForm() {
    const [user, setUser] = useState({ name: '', email: '', age: '' });
    const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });
    return (
        <div style={styles.card}>
            <h3>Форма пользователя</h3>
            <input style={styles.input} name="name" placeholder="Имя" value={user.name} onChange={handleChange} />
            <input style={styles.input} name="email" placeholder="Email" value={user.email} onChange={handleChange} />
            <input style={styles.input} name="age" placeholder="Возраст" value={user.age} onChange={handleChange} />
            <div style={{ marginTop: '10px', padding: '10px', background: '#f8fafc', borderRadius: '6px' }}>
                <strong>Текущие значения:</strong>
                <div>Имя: {user.name}</div>
                <div>Email: {user.email}</div>
                <div>Возраст: {user.age}</div>
            </div>
        </div>
    );
}

function TodoList() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');
    const [filter, setFilter] = useState('all');

    const addTodo = () => {
        if (input.trim()) {
            setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
            setInput('');
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
    };

    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    return (
        <div style={styles.card}>
            <h3>Список задач</h3>
            <input style={styles.input} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Новая задача" />
            <button style={styles.btn} onClick={addTodo}>Добавить</button>
            <div style={{ margin: '10px 0' }}>
                <button style={styles.btn} onClick={() => setFilter('all')}>Все</button>
                <button style={styles.btn} onClick={() => setFilter('active')}>Активные</button>
                <button style={styles.btn} onClick={() => setFilter('completed')}>Завершенные</button>
            </div>
            <ul style={styles.ul}>
                {filteredTodos.map(todo => (
                    <li key={todo.id} style={{...styles.li, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#94a3b8' : '#1e293b'}} onClick={() => toggleTodo(todo.id)}>
                        {todo.text}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function Timer() {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval;
        if (isRunning) {
            interval = setInterval(() => setTime(prev => prev + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    return (
        <div style={styles.card}>
            <h3>Таймер: {time} сек.</h3>
            <button style={styles.btn} onClick={() => setIsRunning(!isRunning)}>{isRunning ? 'Пауза' : 'Старт'}</button>
            <button style={styles.btn} onClick={() => { setTime(0); setIsRunning(false); }}>Сброс</button>
        </div>
    );
}

function WindowSize() {
    const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
    useEffect(() => {
        const handleResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return (
        <div style={styles.card}>
            <h3>Размер окна: {size.width}x{size.height}</h3>
        </div>
    );
}

function DataFetcher() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
                const userData = await response.json();
                setData(userData);
            } catch (err) {
                setError('Ошибка загрузки данных');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div style={styles.card}>
            <h3>Загрузка данных</h3>
            {loading && <div>Загрузка...</div>}
            {error && <div style={{ color: 'red' }}>{error}</div>}
            {data && (
                <div>
                    <div><strong>Имя:</strong> {data.name}</div>
                    <div><strong>Email:</strong> {data.email}</div>
                    <div><strong>Телефон:</strong> {data.phone}</div>
                </div>
            )}
        </div>
    );
}

function BasicHooks() {
    return (
        <div>
            <h2 style={{ borderBottom: '2px solid #7f9ee7', paddingBottom: '10px' }}>Базовые хуки: useState и useEffect</h2>
            <h3>Задание 1: useState</h3>
            <Counter />
            <UserForm />
            <TodoList />
            <h3>Задание 2: useEffect</h3>
            <Timer />
            <WindowSize />
            <DataFetcher />
        </div>
    );
}

export default BasicHooks;