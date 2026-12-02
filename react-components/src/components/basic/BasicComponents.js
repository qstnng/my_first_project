import React, { useState } from 'react';

// 1.1 Функциональный компонент с props
const WelcomeMessage = ({ name, age }) => (
  <div className="output">Привет, {name}! Тебе {age} лет.</div>
);

// 1.2 Карточка пользователя (без картинки, как просили)
const UserCard = ({ user }) => (
  <div className="user-card">
    <h4>{user.name}</h4>
    <p>Email: {user.email}</p>
    <span style={{ color: user.isOnline ? 'green' : 'red', fontWeight: 'bold' }}>
      {user.isOnline ? '● Онлайн' : '○ Офлайн'}
    </span>
  </div>
);

// 1.3 Кастомная кнопка
const Button = ({ variant = 'primary', size = 'medium', onClick, children }) => {
  const bgColor = variant === 'primary' ? '#3498db' : '#95a5a6';
  const padding = size === 'large' ? '1rem 2rem' : '0.75rem 1.5rem';
  return (
    <button style={{ backgroundColor: bgColor, padding }} onClick={onClick}>
      {children}
    </button>
  );
};

// 2.1 Карточка с children
const Card = ({ title, children }) => (
  <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0', borderRadius: '8px' }}>
    <h3 style={{ marginTop: 0 }}>{title}</h3>
    <div>{children}</div>
  </div>
);

// 2.2 Toggle
const Toggle = ({ buttonText, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div>
      <button onClick={() => setIsVisible(!isVisible)}>{buttonText}</button>
      {isVisible && <div style={{ marginTop: '10px', padding: '10px', background: '#e9ecef', borderRadius: '4px' }}>{children}</div>}
    </div>
  );
};

// 2.3 Условный рендеринг
const ConditionalMessage = ({ status }) => {
  const messages = {
    success: 'Операция выполнена успешно!',
    error: 'Произошла ошибка!',
    warning: 'Внимание!'
  };
  const colors = { success: 'green', error: 'red', warning: 'orange' };
  return <div style={{ color: colors[status], margin: '10px 0' }}>{messages[status]}</div>;
};

function BasicComponents() {
  const userData = {
    name: "Анна Иванова",
    email: "anna@example.com",
    isOnline: true,
  };

  return (
    <section className="task-section">
      <h2>Базовые компоненты</h2>

      <div className="component-demo">
        <h3>Задание 1: Компоненты с props</h3>
        <div id="basic-output-1" className="output">
          <WelcomeMessage name="Иван" age={25} />
          <UserCard user={userData} />
          <Button variant="primary" onClick={() => alert('Клик!')}>Нажми меня</Button>
        </div>
      </div>

      <div className="component-demo">
        <h3>Задание 2: Children и условный рендеринг</h3>
        <div id="basic-output-2" className="output">
          <Card title="Пример карточки">
            <p>Это содержимое карточки</p>
          </Card>
          <Toggle buttonText="Показать/скрыть">
            <p>Секретный контент!</p>
          </Toggle>
          <ConditionalMessage status="success" />
          <ConditionalMessage status="error" />
        </div>
      </div>
    </section>
  );
}

export default BasicComponents;