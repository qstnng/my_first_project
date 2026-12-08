import React, { useState, useEffect } from 'react';

const styles = {
    section: { backgroundColor: '#fff', padding: '2rem', borderRadius: '16px', marginBottom: '2rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' },
    card: { border: '1px solid #e2e8f0', padding: '20px', margin: '15px 0', borderRadius: '12px', background: '#f8fafc' },
    input: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', margin: '4px', fontSize: '14px', width: '100%', maxWidth: '300px' },
    h2: { borderBottom: '2px solid #7f9ee7', paddingBottom: '10px', color: '#0f172a' },
    h3: { color: '#334155', marginTop: '20px' }
};

function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(error);
        }
    }, [key, value]);

    return [value, setValue];
}

function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        fetch(url)
            .then(res => {
                if (!res.ok) throw new Error('Ошибка сети');
                return res.json();
            })
            .then(data => setData(data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [url]);

    return { data, loading, error };
}

function CustomHooks() {
    const [name, setName] = useLocalStorage('username', 'Гость');
    const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/todos/1');

    return (
        <div style={styles.section}>
            <h2 style={styles.h2}>Кастомные хуки</h2>

            <div style={styles.card}>
                <h3>7.1. useLocalStorage</h3>
                <input style={styles.input} value={name} onChange={(e) => setName(e.target.value)} />
                <p style={{ color: '#475569' }}>Привет, <strong>{name}</strong>! (Обновите страницу, значение сохранится)</p>
            </div>

            <div style={styles.card}>
                <h3>7.2. useFetch</h3>
                {loading && <p>Загрузка...</p>}
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {data && (
                    <div>
                        <p style={{ color: '#475569' }}><strong>Задача:</strong> {data.title}</p>
                        <p style={{ color: '#475569' }}><strong>Статус:</strong> {data.completed ? 'Выполнено' : 'Не выполнено'}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CustomHooks;