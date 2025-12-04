// src/pages/Settings.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Settings({ onResetAll, onClearAllData }) {
  const navigate = useNavigate();

  const handleClearAll = () => {
    if (
      window.confirm(
        'Точно удалить все технологии и прогресс? Это действие необратимо.'
      )
    ) {
      onClearAllData && onClearAllData();
      navigate('/');
    }
  };

  const handleResetStatuses = () => {
    if (
      window.confirm(
        'Сбросить статусы всех технологий на "Не начато"?'
      )
    ) {
      onResetAll && onResetAll();
    }
  };

  return (
    <div className="page">
      <h1>Настройки</h1>

      <section className="settings-section">
        <h2>Прогресс</h2>
        <button onClick={handleResetStatuses}>
          Сбросить статусы всех технологий
        </button>
      </section>

      <section className="settings-section">
        <h2>Данные приложения</h2>
        <p>Можно полностью очистить список технологий и начать с нуля.</p>
        <button className="danger" onClick={handleClearAll}>
          Удалить все данные
        </button>
      </section>
    </div>
  );
}

export default Settings;
