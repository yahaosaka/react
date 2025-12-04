// src/pages/DataImportExport.js
import React, { useState } from 'react';
import './DataImportExport.css';

/**
 * Компонент для импорта/экспорта технологий.
 * ОПИРАЕТСЯ на state из App:
 *   technologies — массив технологий
 *   setTechnologies — setState из App
 */
function DataImportExport({ technologies, setTechnologies }) {
  const [status, setStatus] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // --- Сохранение в localStorage (на всякий случай отдельной кнопкой) ---
  const saveToLocalStorage = () => {
    try {
      localStorage.setItem(
        'techTrackerData',
        JSON.stringify(technologies)
      );
      setStatus('Данные сохранены в localStorage');
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      console.error('Ошибка сохранения:', error);
      setStatus('Ошибка сохранения данных');
    }
  };

  // --- Загрузка из localStorage (перезаписываем стейт в App) ---
  const loadFromLocalStorage = () => {
    try {
      const saved = localStorage.getItem('techTrackerData');
      if (saved) {
        const parsed = JSON.parse(saved);
        setTechnologies(parsed);
        setStatus('Данные загружены из localStorage');
      } else {
        setStatus('В localStorage пока нет данных');
      }
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
      setStatus('Ошибка загрузки данных из localStorage');
    }
  };

  // --- Экспорт в JSON-файл ---
  const exportToJSON = () => {
    try {
      const dataStr = JSON.stringify(technologies, null, 2);
      const dataBlob = new Blob([dataStr], {
        type: 'application/json',
      });

      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `technologies_${new Date()
        .toISOString()
        .split('T')[0]}.json`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);

      setStatus('Данные экспортированы в JSON');
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      console.error('Ошибка экспорта:', error);
      setStatus('Ошибка экспорта данных');
    }
  };

  // --- Импорт из выбранного JSON файла ---
  const importFromJSON = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);

        if (!Array.isArray(imported)) {
          throw new Error('Неверный формат данных (ожидается массив)');
        }

        // можно добавить доп. проверки структуры, если хочется
        setTechnologies(imported);
        setStatus(`Импортировано технологий: ${imported.length}`);
        setTimeout(() => setStatus(''), 3000);
      } catch (error) {
        console.error('Ошибка импорта:', error);
        setStatus('Ошибка импорта: неверный формат файла');
      }
    };

    reader.readAsText(file);

    // важный момент из методички: очищаем value, чтобы повторный выбор того же файла сработал
    event.target.value = '';
  };

  // --- drag & drop область ---

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (!file || file.type !== 'application/json') {
      setStatus('Ожидается JSON-файл');
      setTimeout(() => setStatus(''), 3000);
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (!Array.isArray(imported)) {
          throw new Error('Неверный формат данных (ожидается массив)');
        }
        setTechnologies(imported);
        setStatus(`Импортировано технологий: ${imported.length}`);
        setTimeout(() => setStatus(''), 3000);
      } catch (error) {
        console.error('Ошибка импорта:', error);
        setStatus('Ошибка импорта: неверный формат файла');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="page data-import-export">
      <h1>Импорт и экспорт данных</h1>

      {/* статусное сообщение */}
      {status && <div className="status-message">{status}</div>}

      {/* кнопки */}
      <div className="controls">
        <button
          onClick={exportToJSON}
          disabled={technologies.length === 0}
        >
          Экспорт в JSON
        </button>

        <label className="file-input-label">
          Импорт из JSON
          <input
            type="file"
            accept=".json"
            onChange={importFromJSON}
            style={{ display: 'none' }}
          />
        </label>

        <button
          onClick={saveToLocalStorage}
          disabled={technologies.length === 0}
        >
          Сохранить в localStorage
        </button>

        <button onClick={loadFromLocalStorage}>
          Загрузить из localStorage
        </button>
      </div>

      {/* drag&drop-зона */}
      <div
        className={`drop-zone ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        Перетащите JSON-файл сюда
      </div>

      {/* список технологий для наглядности */}
      {technologies.length > 0 && (
        <div className="technologies-list">
          <h2>Текущие технологии ({technologies.length})</h2>
          <ul>
            {technologies.map((tech) => (
              <li key={tech.id ?? tech.title}>
                <strong>{tech.title}</strong> — {tech.status}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default DataImportExport;
