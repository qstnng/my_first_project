import React, { useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  gender: '',
  newsletter: false,
  age: '',
  about: ''
};

function UserRegistrationForm() {
  const [formData, setFormData] = useState(initialForm);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: type === 'checkbox' ? checked : value
    }));
    setSubmittedData(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData({ ...formData });
  };

  return (
    <div className="form-card">
      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="field">
          <span>Имя</span>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Введите имя"
            required
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            required
          />
        </label>

        <label className="field">
          <span>Пароль</span>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Введите пароль"
            required
          />
        </label>

        <label className="field">
          <span>Подтверждение пароля</span>
          <input
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Повторите пароль"
            required
          />
        </label>

        <fieldset className="field fieldset-field">
          <legend>Пол</legend>
          <div className="choice-row">
            <label className="choice">
              <input
                type="radio"
                name="gender"
                value="Мужской"
                checked={formData.gender === 'Мужской'}
                onChange={handleChange}
                required
              />
              <span>Мужской</span>
            </label>
            <label className="choice">
              <input
                type="radio"
                name="gender"
                value="Женский"
                checked={formData.gender === 'Женский'}
                onChange={handleChange}
              />
              <span>Женский</span>
            </label>
          </div>
        </fieldset>

        <label className="field">
          <span>Возраст</span>
          <select name="age" value={formData.age} onChange={handleChange} required>
            <option value="">Выберите возраст</option>
            <option value="До 18 лет">До 18 лет</option>
            <option value="18–25 лет">18–25 лет</option>
            <option value="26–35 лет">26–35 лет</option>
            <option value="36–45 лет">36–45 лет</option>
            <option value="Старше 45 лет">Старше 45 лет</option>
          </select>
        </label>

        <label className="field field-wide">
          <span>О себе</span>
          <textarea
            name="about"
            value={formData.about}
            onChange={handleChange}
            placeholder="Расскажите немного о себе"
            rows="3"
            required
          />
        </label>

        <label className="choice newsletter-choice field-wide">
          <input
            type="checkbox"
            name="newsletter"
            checked={formData.newsletter}
            onChange={handleChange}
          />
          <span>Подписаться на рассылку</span>
        </label>

        <div className="form-actions field-wide">
          <button className="primary-button" type="submit">Отправить форму</button>
          <button className="secondary-button" type="button" onClick={() => {
            setFormData(initialForm);
            setSubmittedData(null);
          }}>
            Очистить
          </button>
        </div>
      </form>

      {submittedData && (
        <div className="success-message" role="status">
          <strong>Форма отправлена.</strong>
          <p>Пользователь: {submittedData.name}. Email: {submittedData.email}.</p>
        </div>
      )}
    </div>
  );
}

export default UserRegistrationForm;
