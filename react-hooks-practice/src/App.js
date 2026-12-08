import React from 'react';
import BasicHooks from './components/BasicHooks';
import AdvancedHooks from './components/AdvancedHooks';
import CustomHooks from './components/CustomHooks';

function App() {
  const styles = {
    app: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#f1f5f9',
      minHeight: '100vh',
      padding: '20px',
      color: '#1e293b'
    },
    header: {
      textAlign: 'center',
      backgroundColor: '#ffffff',
      padding: '2rem',
      borderRadius: '16px',
      marginBottom: '2rem',
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
      border: '1px solid #e2e8f0'
    },
    main: {
      maxWidth: '1000px',
      margin: '0 auto'
    },
    section: {
      backgroundColor: '#ffffff',
      padding: '2rem',
      borderRadius: '16px',
      marginBottom: '2rem',
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
      border: '1px solid #e2e8f0'
    },
    button: {
      backgroundColor: '#7f9ee7',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '6px',
      cursor: 'pointer',
      margin: '4px',
      fontSize: '14px'
    },
    input: {
      padding: '8px 12px',
      borderRadius: '6px',
      border: '1px solid #cbd5e1',
      margin: '4px',
      fontSize: '14px'
    }
  };

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={{ margin: 0, color: '#0f172a' }}>Практическая работа 16: React Хуки</h1>
        <p style={{ color: '#64748b', marginTop: '10px' }}>Использование встроенных и кастомных хуков</p>
      </header>

      <main style={styles.main}>
        <BasicHooks style={styles.section} />
        <AdvancedHooks style={styles.section} />
        <CustomHooks style={styles.section} />
      </main>
    </div>
  );
}

export default App;