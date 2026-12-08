import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    subject: "general"
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  // Передача данных формы
  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/contact/success", {
      state: {
        message: "Ваше сообщение успешно отправлено!",
        formData
      }
    });
  };

  return (
    <section className="content-card">
      <span className="eyebrow">Обратная связь</span>
      <h1>Свяжитесь с нами</h1>
      <p className="muted">Заполните форму, и мы свяжемся с вами.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Имя
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </label>
        <label>
          Тема
          <select name="subject" value={formData.subject} onChange={handleChange}>
            <option value="general">Общий вопрос</option>
            <option value="support">Техническая поддержка</option>
            <option value="sales">Вопросы по продажам</option>
            <option value="feedback">Обратная связь</option>
          </select>
        </label>
        <label>
          Сообщение
          <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required />
        </label>
        <button className="button-link" type="submit">Отправить сообщение</button>
      </form>
    </section>
  );
}

export default Contact;