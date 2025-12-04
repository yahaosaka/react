// src/pages/TechnologyList.js
import React from 'react';
import { Box } from '@mui/material';
import SimpleTechCard from '../components/SimpleTechCard';

function TechnologyList({ technologies }) {
  return (
    <div className="page">
      <h1>Все технологии</h1>

      {technologies.length === 0 ? (
        <p>Пока нет технологий. Добавьте новую на странице «Добавить».</p>
      ) : (
        <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
          {technologies.map((tech) => (
            <SimpleTechCard key={tech.id} technology={tech} />
          ))}
        </Box>
      )}
    </div>
  );
}

export default TechnologyList;
