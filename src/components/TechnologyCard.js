// src/components/TechnologyCard.js
import { useState } from 'react';
import './TechnologyCard.css';

function TechnologyNotes({ notes, onNotesChange, techId }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedNotes, setEditedNotes] = useState(notes || '');
  const [charCount, setCharCount] = useState(notes?.length || 0);

  const handleSave = () => {
    if (editedNotes.trim() !== (notes || '')) {
      onNotesChange(techId, editedNotes.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedNotes(notes || '');
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setEditedNotes(value);
    setCharCount(value.length);
  };

  const getCharCounterClass = () => {
    if (charCount > 500) return 'error';
    if (charCount > 400) return 'warning';
    return '';
  };

  return (
    <div className="technology-notes">
      <div className="notes-header">
        <h4>Заметки</h4>
        <button 
          className="notes-toggle-btn"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? '✕ Отмена' : (notes ? '✏️ Редактировать' : '➕ Добавить заметки')}
        </button>
      </div>
      
      <div className="notes-content">
        {isEditing ? (
          <>
            <textarea
              className="notes-textarea"
              value={editedNotes}
              onChange={handleChange}
              placeholder="Добавьте свои заметки по этой технологии..."
              maxLength={500}
              autoFocus
            />
            <div className={`notes-char-counter ${getCharCounterClass()}`}>
              {charCount}/500 символов
            </div>
            <div className="notes-actions">
              <button className="notes-btn notes-btn-cancel" onClick={handleCancel}>
                Отмена
              </button>
              <button className="notes-btn notes-btn-save" onClick={handleSave}>
                Сохранить заметки
              </button>
            </div>
          </>
        ) : (
          <div className={`notes-display ${!notes ? 'empty' : ''}`}>
            {notes || 'Заметок пока нет. Нажмите "Добавить заметки", чтобы добавить...'}
          </div>
        )}
      </div>
    </div>
  );
}

function TechnologyCard({ id, title, description, status, onToggleStatus, notes, onNotesChange }) {
  const [isClickable, setIsClickable] = useState(true);
  
  const statusClass = `techcard-status-${status}`;
  const statusText = {
    'completed': '✅ Выполнено',
    'in-progress': '⚡ В процессе',
    'not-started': '⏳ Не начато'
  }[status];

  const handleCardClick = (e) => {
    // Предотвращаем клик, если кликнули на заметки
    if (e.target.closest('.technology-notes')) {
      return;
    }
    if (isClickable) {
      setIsClickable(false);
      onToggleStatus();
      // Блокируем повторный клик на 300мс
      setTimeout(() => setIsClickable(true), 300);
    }
  };

  return (
    <div
      className={`techcard ${statusClass} ${isClickable ? '' : 'pulse'}`}
      onClick={handleCardClick}
    >
      <div className="techcard-progress">
        <div className="techcard-progress-bar"></div>
      </div>
      
      <h2 className="techcard-title">{title}</h2>
      <p className="techcard-description">{description}</p>

      <div className="techcard-footer">
        <span className="techcard-status-label">{statusText}</span>
        <span className="techcard-click-hint">Нажмите для смены статуса</span>
      </div>
      
      <TechnologyNotes
        notes={notes}
        onNotesChange={onNotesChange}
        techId={id}
      />
    </div>
  );
}

export default TechnologyCard;