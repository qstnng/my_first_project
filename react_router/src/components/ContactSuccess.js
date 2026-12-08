import { Link, useLocation } from "react-router-dom";

const subjectNames = {
  general: "Общий вопрос",
  support: "Техническая поддержка",
  sales: "Вопросы по продажам",
  feedback: "Обратная связь"
};

function ContactSuccess() {
  const location = useLocation();
  const { message, formData } = location.state || {};

  return (
    <section className="content-card success-card">
      <span className="success-icon">✓</span>
      <span className="eyebrow">Готово</span>
      <h1>Успех!</h1>
      {message ? <p className="success-message">{message}</p> : <p>Нет данных для отображения.</p>}
      {formData && (
        <div className="submitted-data">
          <h2>Отправленные данные</h2>
          <p><strong>Имя:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Тема:</strong> {subjectNames[formData.subject] || formData.subject}</p>
          <p><strong>Сообщение:</strong> {formData.message}</p>
        </div>
      )}
      <div className="success-actions">
        <Link className="button-link" to="/contact">Отправить еще сообщение</Link>
        <Link className="text-link" to="/">На главную</Link>
      </div>
    </section>
  );
}

export default ContactSuccess;