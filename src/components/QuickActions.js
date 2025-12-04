// src/components/QuickActions.js
import React, { useState } from 'react';
import Modal from './Modal';

function QuickActions({
  onMarkAllCompleted,
  onResetAll,
  onRandomNext,
  technologies,
}) {
  const [showExportModal, setShowExportModal] = useState(false);

  const handleExport = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      technologies: technologies,
    };

    const dataStr = JSON.stringify(data, null, 2);

    // По заданию достаточно вывести в консоль:
    console.log('Данные для экспорта:', dataStr);

    // Открываем модалку
    setShowExportModal(true);

    // 🔽 Дополнительно: если хочешь реально скачать файл, см. пункт 4
  };

  return (
    <div className="quick-actions">
      <button onClick={onMarkAllCompleted}>
        Отметить все как выполненные
      </button>

      <button onClick={onResetAll}>
        Сбросить все статусы
      </button>

      <button onClick={onRandomNext}>
        Случайный выбор следующей технологии
      </button>

      {/* Новая кнопка экспорта */}
      <button onClick={handleExport}>
        Экспорт данных
      </button>

      {/* Модальное окно */}
      <Modal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        title="Экспорт данных"
      >
        <p>Данные подготовлены для экспорта.</p>
        <p>Открой консоль разработчика (F12 → Console), чтобы увидеть JSON.</p>
        <button onClick={() => setShowExportModal(false)}>
          Закрыть
        </button>
      </Modal>
    </div>
  );
}

export default QuickActions;
