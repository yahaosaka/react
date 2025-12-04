// src/pages/Deadlines.js
import React, { useState, useEffect } from 'react';

function Deadlines({ technologies, onSetDeadline }) {
  const [formData, setFormData] = useState({
    technologyId: '',
    deadline: '',
    comment: '',
  });

  const [errors, setErrors] = useState({});
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = (data = formData) => {
    const newErrors = {};

    if (!data.technologyId) {
      newErrors.technologyId = 'Выберите технологию.';
    }

    if (!data.deadline) {
      newErrors.deadline = 'Укажите дату дедлайна.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const deadlineDate = new Date(data.deadline);
      if (deadlineDate < today) {
        newErrors.deadline = 'Дедлайн не может быть в прошлом.';
      }
    }

    if (data.comment && data.comment.trim().length < 5) {
      newErrors.comment =
        'Комментарий слишком короткий (минимум 5 символов).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    validate(formData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.technologyId, formData.deadline, formData.comment]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const techIdNum = Number(formData.technologyId);
    onSetDeadline(techIdNum, formData.deadline);

    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  return (
    <div className="page">
      <h1>Сроки изучения технологий</h1>
      <p>
        Здесь можно задать дедлайн изучения для конкретной технологии.
        Валидация работает в реальном времени.
      </p>

      <form
        className="form"
        onSubmit={handleSubmit}
        aria-labelledby="deadline-form-title"
      >
        <h2 id="deadline-form-title">Форма установки дедлайна</h2>

        {/* выбор технологии */}
        <div className="form-field">
          <label htmlFor="deadline-tech">
            Технология <span aria-label="обязательное поле">*</span>
          </label>
          <select
            id="deadline-tech"
            value={formData.technologyId}
            onChange={handleChange('technologyId')}
            aria-required="true"
            aria-invalid={!!errors.technologyId}
            aria-describedby={
              errors.technologyId ? 'deadline-tech-error' : undefined
            }
          >
            <option value="">— выберите технологию —</option>
            {technologies.map((tech) => (
              <option key={tech.id} value={tech.id}>
                {tech.title}
              </option>
            ))}
          </select>
          {errors.technologyId && (
            <span
              id="deadline-tech-error"
              className="error-text"
              role="alert"
            >
              {errors.technologyId}
            </span>
          )}
        </div>

        {/* дата дедлайна */}
        <div className="form-field">
          <label htmlFor="deadline-date">
            Дата дедлайна <span aria-label="обязательное поле">*</span>
          </label>
          <input
            id="deadline-date"
            type="date"
            value={formData.deadline}
            onChange={handleChange('deadline')}
            aria-required="true"
            aria-invalid={!!errors.deadline}
            aria-describedby={
              errors.deadline ? 'deadline-date-error' : undefined
            }
          />
          {errors.deadline && (
            <span
              id="deadline-date-error"
              className="error-text"
              role="alert"
            >
              {errors.deadline}
            </span>
          )}
        </div>

        {/* комментарий */}
        <div className="form-field">
          <label htmlFor="deadline-comment">Комментарий (опционально)</label>
          <textarea
            id="deadline-comment"
            rows="3"
            value={formData.comment}
            onChange={handleChange('comment')}
            aria-invalid={!!errors.comment}
            aria-describedby={
              errors.comment ? 'deadline-comment-error' : undefined
            }
          />
          {errors.comment && (
            <span
              id="deadline-comment-error"
              className="error-text"
              role="alert"
            >
              {errors.comment}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={Object.keys(errors).length > 0}
          aria-disabled={Object.keys(errors).length > 0}
        >
          Сохранить дедлайн
        </button>

        {submitSuccess && (
          <p className="success-text" role="status" aria-live="polite">
            Дедлайн успешно сохранён.
          </p>
        )}
      </form>

      {technologies.some((t) => t.deadline) && (
        <section className="deadline-summary">
          <h2>Текущие дедлайны</h2>
          <ul>
            {technologies
              .filter((t) => t.deadline)
              .map((t) => (
                <li key={t.id}>
                  <strong>{t.title}:</strong> до {t.deadline.split('-').reverse().join('-')}
                </li>
              ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default Deadlines;
