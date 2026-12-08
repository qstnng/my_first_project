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

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Введите имя.';
  }

  if (!values.email.trim()) {
    errors.email = 'Введите email.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Введите email в корректном формате.';
  }

  if (!values.password) {
    errors.password = 'Введите пароль.';
  } else if (values.password.length < 8) {
    errors.password = 'Пароль должен содержать минимум 8 символов.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Подтвердите пароль.';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Пароли не совпадают.';
  }

  if (!values.gender) {
    errors.gender = 'Выберите пол.';
  }

  if (!values.age) {
    errors.age = 'Выберите возраст.';
  }

  if (!values.about.trim()) {
    errors.about = 'Заполните поле «О себе».';
  }

  return errors;
}

function UserRegistrationFormWithValidation() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [wasSubmitted, setWasSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const updatedData = {
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    };

    setFormData(updatedData);
    setSubmittedData(null);

    if (wasSubmitted) {
      setErrors(validateForm(updatedData));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setWasSubmitted(true);
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData({ ...formData });
    } else {
      setSubmittedData(null);
    }
  };

  const handleReset = () => {
    setFormData(initialForm);
    setErrors({});
    setSubmittedData(null);
    setWasSubmitted(false);
  };

  const errorFor = (fieldName) => errors[fieldName] ? (
    <span className="field-error" id={`${fieldName}-error`}>
      {errors[fieldName]}
    </span>
  ) : null;

  return (
    <div className="form-card">
      <form className="form-grid" onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span>Имя</span>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Введите имя"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errorFor('name')}
        </label>

        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errorFor('email')}
        </label>

        <label className="field">
          <span>Пароль</span>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Минимум 8 символов"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errorFor('password')}
        </label>

        <label className="field">
          <span>Подтверждение пароля</span>
          <input
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Повторите пароль"
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
          />
          {errorFor('confirmPassword')}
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
          {errorFor('gender')}
        </fieldset>

        <label className="field">
          <span>Возраст</span>
          <select
            name="age"
            value={formData.age}
            onChange={handleChange}
            aria-invalid={Boolean(errors.age)}
            aria-describedby={errors.age ? 'age-error' : undefined}
          >
            <option value="">Выберите возраст</option>
            <option value="До 18 лет">До 18 лет</option>
            <option value="18–25 лет">18–25 лет</option>
            <option value="26–35 лет">26–35 лет</option>
            <option value="36–45 лет">36–45 лет</option>
            <option value="Старше 45 лет">Старше 45 лет</option>
          </select>
          {errorFor('age')}
        </label>

        <label className="field field-wide">
          <span>О себе</span>
          <textarea
            name="about"
            value={formData.about}
            onChange={handleChange}
            placeholder="Расскажите немного о себе"
            rows="3"
            aria-invalid={Boolean(errors.about)}
            aria-describedby={errors.about ? 'about-error' : undefined}
          />
          {errorFor('about')}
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
          <button className="primary-button" type="submit">Проверить и отправить</button>
          <button className="secondary-button" type="button" onClick={handleReset}>
            Очистить
          </button>
        </div>
      </form>

      {submittedData && (
        <div className="success-message" role="status">
          <strong>Данные успешно проверены и отправлены.</strong>
          <p>Пользователь: {submittedData.name}. Email: {submittedData.email}.</p>
        </div>
      )}
    </div>
  );
}

export default UserRegistrationFormWithValidation;
