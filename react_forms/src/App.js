import React from 'react';
import UserRegistrationForm from './UserRegistrationForm.js';
import UserRegistrationFormWithValidation from './UserRegistrationFormWithValidation.js';
import ContactFormUncontrolled from './ContactFormUncontrolled.js';

function App() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">Практическая работа №17</p>
        <h1>React: работа с формами</h1>
        <p className="page-description">
          Примеры управляемых форм, проверки введённых данных и работы с useRef.
        </p>
      </header>

      <section className="work-section" aria-labelledby="basic-form-title">
        <div className="section-heading">
          <span className="section-number">01</span>
          <div>
            <h2 id="basic-form-title">Базовая форма регистрации</h2>
            <p>Управляемые компоненты и обработчик изменения полей.</p>
          </div>
        </div>
        <UserRegistrationForm />
      </section>

      <section className="work-section" aria-labelledby="validation-form-title">
        <div className="section-heading">
          <span className="section-number">02</span>
          <div>
            <h2 id="validation-form-title">Регистрация с валидацией</h2>
            <p>Проверка обязательных полей, email и совпадения паролей.</p>
          </div>
        </div>
        <UserRegistrationFormWithValidation />
      </section>

      <section className="work-section" aria-labelledby="contact-form-title">
        <div className="section-heading">
          <span className="section-number">03</span>
          <div>
            <h2 id="contact-form-title">Форма обратной связи</h2>
            <p>Неуправляемые поля формы с использованием useRef.</p>
          </div>
        </div>
        <ContactFormUncontrolled />
      </section>

      <footer className="page-footer">
        <span>Практическая работа №17</span>
        <span>React · Формы и валидация</span>
      </footer>
    </main>
  );
}

export default App;
