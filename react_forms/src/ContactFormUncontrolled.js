import React, { useRef, useState } from 'react';

function ContactFormUncontrolled() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const [submittedMessage, setSubmittedMessage] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const contactData = {
      name: nameRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      message: messageRef.current.value.trim()
    };

    setSubmittedMessage(contactData);
    event.currentTarget.reset();
  };

  return (
    <div className="form-card">
      <form className="form-grid single-column" onSubmit={handleSubmit}>
        <label className="field">
          <span>Ваше имя</span>
          <input
            ref={nameRef}
            type="text"
            name="contactName"
            placeholder="Введите имя"
            required
          />
        </label>

        <label className="field">
          <span>Email для ответа</span>
          <input
            ref={emailRef}
            type="email"
            name="contactEmail"
            placeholder="name@example.com"
            required
          />
        </label>

        <label className="field">
          <span>Сообщение</span>
          <textarea
            ref={messageRef}
            name="message"
            placeholder="Напишите сообщение"
            rows="4"
            required
          />
        </label>

        <div className="form-actions">
          <button className="primary-button" type="submit">Отправить сообщение</button>
        </div>
      </form>

      {submittedMessage && (
        <div className="success-message" role="status">
          <strong>Сообщение отправлено.</strong>
          <p>Отправитель: {submittedMessage.name}. Email: {submittedMessage.email}.</p>
          <p>{submittedMessage.message}</p>
        </div>
      )}
    </div>
  );
}

export default ContactFormUncontrolled;
