// src/pages/TechnologyDetail.js
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

function TechnologyDetail({ technologies, onUpdateStatus }) {
  const { techId } = useParams();
  const navigate = useNavigate();

  const id = Number(techId);
  const technology = technologies.find((t) => t.id === id);

  if (!technology) {
    return (
      <div className="page">
        <h1>Технология не найдена</h1>
        <p>Технология с ID {techId} не существует.</p>
        <button onClick={() => navigate(-1)} className="btn">
          ← Назад
        </button>
      </div>
    );
  }

  const setStatus = (status) => {
    onUpdateStatus(technology.id, status);
  };

  return (
    <div className="page">
      <div className="page-header">
        <Link to="/technologies" className="back-link">
          ← Назад к списку
        </Link>
        <h1>{technology.title}</h1>
      </div>

      <div className="technology-detail">
        <div className="detail-section">
          <h3>Описание</h3>
          <p>{technology.description}</p>
        </div>

        <div className="detail-section">
          <h3>Статус изучения</h3>
          <div className="status-buttons">
            <button
              onClick={() => setStatus('not-started')}
              className={
                technology.status === 'not-started' ? 'active' : ''
              }
            >
              Не начато
            </button>
            <button
              onClick={() => setStatus('in-progress')}
              className={
                technology.status === 'in-progress' ? 'active' : ''
              }
            >
              В процессе
            </button>
            <button
              onClick={() => setStatus('completed')}
              className={
                technology.status === 'completed' ? 'active' : ''
              }
            >
              Завершено
            </button>
          </div>
        </div>

        {technology.notes && (
          <div className="detail-section">
            <h3>Мои заметки</h3>
            <p>{technology.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TechnologyDetail;
