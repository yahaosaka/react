// src/components/RoadmapImporter.js
import React, { useState } from 'react';
import useTechnologiesApi from '../hooks/useTechnologiesApi';

// onImportTechnologies — колбэк из App, который добавит технологии в твой state
function RoadmapImporter({ onImportTechnologies }) {
  const { technologies, loading, error, refetch } = useTechnologiesApi();
  const [importing, setImporting] = useState(false);

  const handleImport = async () => {
    if (!technologies.length) return;

    setImporting(true);
    try {
      // Преобразуем "API-технологии" в формат твоего трекера
      const prepared = technologies.map((tech) => ({
        id: Date.now() + Math.random(), // свой уникальный ID
        title: tech.title,
        description: tech.description,
        status: 'not-started',
        notes: '',
      }));

      onImportTechnologies(prepared);
      alert(`Импортировано технологий: ${prepared.length}`);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="roadmap-importer">
      <h3>Импорт технологий из внешнего API</h3>

      {loading && <p>Загрузка списка технологий из API...</p>}

      {error && (
        <div className="error-message">
          <p>Ошибка при загрузке: {error}</p>
          <button onClick={refetch}>Повторить попытку</button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p>Доступно технологий из API: {technologies.length}</p>
          <button
            onClick={handleImport}
            disabled={importing || technologies.length === 0}
          >
            {importing ? 'Импортируем...' : 'Импортировать в трекер'}
          </button>
        </>
      )}
    </div>
  );
}

export default RoadmapImporter;
