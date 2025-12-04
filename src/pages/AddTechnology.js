// src/pages/AddTechnology.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function AddTechnology({ onAddTechnology }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [titleError, setTitleError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (title.trim().length > 0 && title.trim().length < 3) {
      setTitleError('Название должно содержать минимум 3 символа');
    } else if (title.trim().length > 50) {
      setTitleError('Название не должно превышать 50 символов');
    } else {
      setTitleError('');
    }
  }, [title]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || titleError) return;

    setIsSubmitting(true);

    const newTech = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      status: 'not-started',
      notes: '',
      createdAt: new Date().toISOString(),
    };

    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 800));
    
    onAddTechnology(newTech);
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Автоматический редирект через 2 секунды
    setTimeout(() => {
      navigate('/technologies');
    }, 2000);
  };

  const titleCharCount = title.length;
  const descriptionCharCount = description.length;

  return (
    <div className="page add-tech-page">
      <h1>Добавить технологию</h1>

      <form className="tech-add-form" onSubmit={handleSubmit}>
        <label>
          <span>Название технологии *</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Например, React Router, TypeScript, Next.js..."
            maxLength={50}
            disabled={isSubmitting}
            aria-invalid={!!titleError}
            aria-describedby={titleError ? "title-error" : undefined}
          />
          <div className="field-requirements">
            Обязательное поле, минимум 3 символа, максимум 50
          </div>
          <div className={`char-count ${titleCharCount > 45 ? 'warning' : ''}`}>
            {titleCharCount}/50 символов
          </div>
          {titleError && (
            <div className="error-text" id="title-error" role="alert">
              {titleError}
            </div>
          )}
        </label>

        <label>
          <span>Описание (опционально)</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Краткое описание технологии, ключевые особенности, для чего используется..."
            maxLength={500}
            disabled={isSubmitting}
          />
          <div className={`char-count ${descriptionCharCount > 450 ? 'warning' : descriptionCharCount > 490 ? 'error' : ''}`}>
            {descriptionCharCount}/500 символов
          </div>
        </label>

        <button 
          type="submit" 
          className={isSubmitting ? 'btn-loading' : ''}
          disabled={!title.trim() || !!titleError || isSubmitting}
        >
          {isSubmitting ? 'Сохранение...' : '💾 Сохранить технологию'}
        </button>

        <Link to="/technologies" className="cancel-btn">
          ← Отмена и вернуться к списку
        </Link>
      </form>

      {showSuccess && (
        <div className="success-message" role="alert" aria-live="assertive">
          <div>
            <strong>Технология успешно добавлена!</strong>
            <p>Перенаправление на страницу технологий...</p>
          </div>
        </div>
      )}

      {/* Подсказки для пользователя */}
      <div className="form-tips">
        <h3>📝 Советы по заполнению:</h3>
        <ul>
          <li>Используйте конкретные названия технологий (React, Node.js, Docker)</li>
          <li>В описании укажите ключевые особенности и назначение</li>
          <li>Добавляйте технологии, которые действительно планируете изучить</li>
          <li>Вы всегда сможете отредактировать или удалить технологию позже</li>
        </ul>
      </div>
    </div>
  );
}

export default AddTechnology;