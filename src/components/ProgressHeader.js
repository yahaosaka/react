// src/components/ProgressHeader.js
import React from 'react';

function ProgressHeader({
  total,
  progress,
  notStartedCount,
  inProgressCount,
  completedCount,
}) {
  return (
    <>
      {/* карточка со статистикой */}
      <div className="progress-header">
        <div className="progress-info">
          <span>Всего: {total}</span>
          <span>Не начато: {notStartedCount}</span>
          <span>В процессе: {inProgressCount}</span>
          <span>Выполнено: {completedCount}</span>
          <span>Прогресс: {progress}%</span>
        </div>
      </div>

      {/* отдельный блок только с полоской */}
      <div className="progress-bar-wrapper">
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </>
  );
}

export default ProgressHeader;
