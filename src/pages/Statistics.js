// src/pages/Statistics.js
import React from 'react';

function Statistics({ technologies }) {
  const total = technologies.length;

  const notStarted = technologies.filter(
    (t) => t.status === 'not-started'
  ).length;
  const inProgress = technologies.filter(
    (t) => t.status === 'in-progress'
  ).length;
  const completed = technologies.filter(
    (t) => t.status === 'completed'
  ).length;

  const percent = (count) =>
    total === 0 ? 0 : Math.round((count / total) * 100);

  return (
    <div className="page">
      <h1>Статистика прогресса</h1>

      {total === 0 ? (
        <p>Пока нет данных. Добавь технологии и отметь их статус.</p>
      ) : (
        <>
          <p>Всего технологий: {total}</p>

          <div className="stats-chart">
            <div className="stats-row">
              <span>Не начато: {notStarted}</span>
              <div className="stats-bar">
                <div
                  className="stats-bar-fill not-started"
                  style={{ width: `${percent(notStarted)}%` }}
                />
              </div>
              <span>{percent(notStarted)}%</span>
            </div>

            <div className="stats-row">
              <span>В процессе: {inProgress}</span>
              <div className="stats-bar">
                <div
                  className="stats-bar-fill in-progress"
                  style={{ width: `${percent(inProgress)}%` }}
                />
              </div>
              <span>{percent(inProgress)}%</span>
            </div>

            <div className="stats-row">
              <span>Завершено: {completed}</span>
              <div className="stats-bar">
                <div
                  className="stats-bar-fill completed"
                  style={{ width: `${percent(completed)}%` }}
                />
              </div>
              <span>{percent(completed)}%</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Statistics;
