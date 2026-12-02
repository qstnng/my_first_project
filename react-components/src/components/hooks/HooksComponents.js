import React, { useState, useEffect, useContext, createContext, useMemo } from 'react';

// 6.1 Счетчик с хуками
function CounterWithHooks() {
  const [count, setCount] = useState(0);
  return (
    <div className="output">
      <div className="counter">{count}</div>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}

// 6.2 Профиль пользователя
function UserProfile() {
  const [name, setName] = useState('Иван');
  const [email, setEmail] = useState('ivan@mail.com');
  return (
    <div className="output">
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Имя" />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <p>Имя: {name}, Email: {email}</p>
    </div>
  );
}

// 6.3 Демонстрация useEffect
function EffectDemo() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log(`Счетчик изменился: ${count}`);
  }, [count]);
  return (
    <div className="output">
      <p>Откройте консоль (F12)</p>
      <button onClick={() => setCount(count + 1)}>Увеличить ({count})</button>
    </div>
  );
}

// 7.1 Кастомный хук useLocalStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };
  return [storedValue, setValue];
}

// 7.2 Кастомный хук useFetch
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => { setData(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [url]);
  return { data, loading };
}

// 7.3 Контекст темы
const ThemeContext = createContext();
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  // Фикс: мемоизируем значение, чтобы React корректно реагировал на изменения
  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useContext(ThemeContext);

  // Стили для наглядной смены темы
  const bgColor = theme === 'light' ? '#ffffff' : '#2c3e50';
  const textColor = theme === 'light' ? '#000000' : '#ffffff';

  return (
    <div style={{ backgroundColor: bgColor, color: textColor, padding: '1rem', borderRadius: '8px', transition: 'all 0.3s' }}>
      <p>Текущая тема: <strong>{theme === 'light' ? 'Светлая' : 'Темная'}</strong></p>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Сменить тему
      </button>
    </div>
  );
}

function HooksComponents() {
  const { data, loading } = useFetch('https://jsonplaceholder.typicode.com/posts/1');
  const [savedText, setSavedText] = useLocalStorage('my-text', '');

  return (
    <section className="task-section">
      <h2>React Hooks</h2>
      <div className="component-demo">
        <h3>Задание 6: useState и useEffect</h3>
        <div id="hooks-output-1" className="output">
          <CounterWithHooks />
          <UserProfile />
          <EffectDemo />
        </div>
      </div>
      <div className="component-demo">
        <h3>Задание 7: Кастомные хуки и Context</h3>
        <div id="hooks-output-2" className="output">
          <h4>useLocalStorage:</h4>
          <input value={savedText} onChange={e => setSavedText(e.target.value)} placeholder="Введите текст..." />
          <p>Сохранено в localStorage: {savedText}</p>

          <h4>useFetch:</h4>
          {loading ? <p>Загрузка...</p> : <p>{data && data.title}</p>}

          <h4>Context (Тема):</h4>
          <ThemeProvider>
            <ThemeToggle />
          </ThemeProvider>
        </div>
      </div>
    </section>
  );
}

export default HooksComponents;