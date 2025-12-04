// src/App.js
import React, { useState, useEffect, useMemo } from 'react';
import './App.css';

import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import DataImportExport from './pages/DataImportExport';
import Contact from './pages/Contact';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// страницы
import Home from './pages/Home';
import TechnologyList from './pages/TechnologyList';
import TechnologyDetail from './pages/TechnologyDetail';
import AddTechnology from './pages/AddTechnology';
import Statistics from './pages/Statistics';
import Settings from './pages/Settings';
import Deadlines from './pages/DeadLines';

const defaultTechnologies = [
  {
    id: 1,
    title: 'React Components',
    description: 'Изучение базовых компонентов',
    status: 'not-started',
    notes: '',
    deadline: '',
  },
  {
    id: 2,
    title: 'JSX Syntax',
    description: 'Освоение синтаксиса JSX',
    status: 'not-started',
    notes: '',
    deadline: '',
  },
  {
    id: 3,
    title: 'State Management',
    description: 'Работа с состоянием компонентов',
    status: 'not-started',
    notes: '',
    deadline: '',
  },
];

function App() {
  const [technologies, setTechnologies] = useState(() => {
    const saved = localStorage.getItem('techTrackerData');
    if (saved) {
      console.log('Данные загружены из localStorage');
      return JSON.parse(saved);
    }
    return defaultTechnologies;
  });

  // ======== ТЕМА MUI (light / dark) ========

  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('themeMode') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('themeMode', themeMode);
  }, [themeMode]);

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: themeMode,
          primary: { main: '#1976d2' },
          secondary: { main: '#dc004e' },
        },
      }),
    [themeMode]
  );

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // ======== ОБРАБОТЧИКИ ДЛЯ ТЕХНОЛОГИЙ ========

  const handleToggleStatus = (id) => {
    setTechnologies((prev) =>
      prev.map((tech) => {
        if (tech.id !== id) return tech;

        let nextStatus;
        if (tech.status === 'not-started') {
          nextStatus = 'in-progress';
        } else if (tech.status === 'in-progress') {
          nextStatus = 'completed';
        } else {
          nextStatus = 'not-started';
        }

        return { ...tech, status: nextStatus };
      })
    );
  };

  const updateTechnologyNotes = (techId, newNotes) => {
    setTechnologies((prevTech) =>
      prevTech.map((tech) =>
        tech.id === techId ? { ...tech, notes: newNotes } : tech
      )
    );
  };

  const handleMarkAllCompleted = () => {
    setTechnologies((prev) =>
      prev.map((tech) => ({
        ...tech,
        status: 'completed',
      }))
    );
  };

  const handleResetAll = () => {
    setTechnologies((prev) =>
      prev.map((tech) => ({
        ...tech,
        status: 'not-started',
      }))
    );
  };

  const handleRandomNext = () => {
    setTechnologies((prev) => {
      const notCompleted = prev.filter(
        (t) => t.status !== 'completed' && t.status !== 'in-progress'
      );

      if (notCompleted.length === 0) {
        return prev;
      }

      const randomTech =
        notCompleted[Math.floor(Math.random() * notCompleted.length)];

      return prev.map((t) =>
        t.id === randomTech.id ? { ...t, status: 'in-progress' } : t
      );
    });
  };

  const handleUpdateStatus = (id, newStatus) => {
    setTechnologies((prev) =>
      prev.map((tech) =>
        tech.id === id ? { ...tech, status: newStatus } : tech
      )
    );
  };

  const handleSetDeadline = (id, deadline) => {
    setTechnologies((prev) =>
      prev.map((tech) =>
        tech.id === id ? { ...tech, deadline } : tech
      )
    );
  };

  const handleBulkUpdateStatus = (ids, newStatus) => {
    setTechnologies((prev) =>
      prev.map((tech) =>
        ids.includes(tech.id) ? { ...tech, status: newStatus } : tech
      )
    );
  };

  const handleAddTechnology = (newTech) => {
    setTechnologies((prev) => [...prev, newTech]);
  };

  const handleImportFromApi = (importedTechnologies) => {
    setTechnologies((prev) => [...prev, ...importedTechnologies]);
  };

  const handleImportFromFile = (importedTechnologies) => {
    const withIds = importedTechnologies.map((tech, index) => ({
      id: tech.id ?? Date.now() + index,
      title: tech.title ?? 'Без названия',
      description: tech.description ?? '',
      status: tech.status ?? 'not-started',
      notes: tech.notes ?? '',
      deadline: tech.deadline ?? '',
    }));
    setTechnologies(withIds);
  };

  const handleClearAllData = () => {
    localStorage.removeItem('techTrackerData');
    setTechnologies([]);
  };

  useEffect(() => {
    localStorage.setItem('techTrackerData', JSON.stringify(technologies));
    console.log('Данные сохранены в localStorage');
  }, [technologies]);

  // ======== РЕНДЕР С ТЕМОЙ ========
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />

      <Router>
        <div className="app">
          <Navigation
            themeMode={themeMode}
            onToggleTheme={toggleTheme}
          />

          <Routes>
            <Route
              path="/"
              element={
                <Home
                  technologies={technologies}
                  onToggleStatus={handleToggleStatus}
                  onNotesChange={updateTechnologyNotes}
                  onMarkAllCompleted={handleMarkAllCompleted}
                  onResetAll={handleResetAll}
                  onRandomNext={handleRandomNext}
                  onImportFromApi={handleImportFromApi}
                  onBulkUpdateStatus={handleBulkUpdateStatus}
                />
              }
            />

            <Route
              path="/technologies"
              element={<TechnologyList technologies={technologies} />}
            />

            <Route
              path="/technology/:techId"
              element={
                <TechnologyDetail
                  technologies={technologies}
                  onUpdateStatus={handleUpdateStatus}
                />
              }
            />

            <Route
              path="/add-technology"
              element={
                <AddTechnology onAddTechnology={handleAddTechnology} />
              }
            />

            <Route
              path="/statistics"
              element={<Statistics technologies={technologies} />}
            />

            <Route
              path="/deadlines"
              element={
                <Deadlines
                  technologies={technologies}
                  onSetDeadline={handleSetDeadline}
                />
              }
            />

            <Route
              path="/settings"
              element={
                <Settings
                  technologies={technologies}
                  onResetAll={handleResetAll}
                  onClearAllData={handleClearAllData}
                  onImportFromFile={handleImportFromFile}
                />
              }
            />

            <Route
              path="/dashboard"
              element={<Dashboard technologies={technologies} />}
            />

            <Route
              path="/data"
              element={
                <DataImportExport
                  technologies={technologies}
                  setTechnologies={setTechnologies}
                />
              }
            />

            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
