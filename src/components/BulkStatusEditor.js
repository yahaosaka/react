// src/components/BulkStatusEditor.js
import React, { useState } from 'react';

function BulkStatusEditor({ technologies, onBulkUpdateStatus }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [newStatus, setNewStatus] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const allIds = technologies.map((t) => t.id);
  const allSelected =
    selectedIds.length > 0 && selectedIds.length === allIds.length;

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allIds);
    }
    setError('');
    setMessage('');
  };

  const toggleOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setError('');
    setMessage('');
  };

  const handleApply = (e) => {
    e.preventDefault();

    if (!selectedIds.length) {
      setError('Выберите хотя бы одну технологию.');
      return;
    }

    if (!newStatus) {
      setError('Выберите статус, который нужно применить.');
      return;
    }

    onBulkUpdateStatus(selectedIds, newStatus);
    setMessage('Статусы успешно обновлены.');
    setError('');
  };

  return (
    <section
      className="bulk-status-editor"
      aria-labelledby="bulk-status-title"
    >
      <h3 id="bulk-status-title">Массовое изменение статусов</h3>

      <form onSubmit={handleApply}>
        <div className="bulk-table" role="group" aria-label="Список технологий">
          <div className="bulk-header">
            <label>
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleAll}
                aria-label={
                  allSelected
                    ? 'Снять выделение со всех технологий'
                    : 'Выделить все технологии'
                }
              />{' '}
              Выделить все
            </label>
            <span>Технология</span>
            <span>Текущий статус</span>
          </div>

          {technologies.map((tech) => (
            <div key={tech.id} className="bulk-row">
              <div>
                <input
                  id={`bulk-tech-${tech.id}`}
                  type="checkbox"
                  checked={selectedIds.includes(tech.id)}
                  onChange={() => toggleOne(tech.id)}
                  aria-labelledby={`bulk-tech-label-${tech.id}`}
                />
              </div>
              <label
                id={`bulk-tech-label-${tech.id}`}
                htmlFor={`bulk-tech-${tech.id}`}
              >
                {tech.title}
              </label>
              <span>{tech.status}</span>
            </div>
          ))}
        </div>

        <div className="bulk-actions">
          <label htmlFor="bulk-status-select">
            Новый статус для выбранных:
          </label>
          <select
            id="bulk-status-select"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            aria-required="true"
          >
            <option value="">— выберите —</option>
            <option value="not-started">Не начато</option>
            <option value="in-progress">В процессе</option>
            <option value="completed">Завершено</option>
          </select>

          <button type="submit">Применить</button>
        </div>

        {error && (
          <p className="error-text" role="alert" aria-live="assertive">
            {error}
          </p>
        )}
        {message && (
          <p className="success-text" aria-live="polite">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}

export default BulkStatusEditor;
