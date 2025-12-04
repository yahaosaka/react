// src/pages/Home.js
import React, { useState } from 'react';
import TechnologyCard from '../components/TechnologyCard';

// Встроенные компоненты вместо отдельных файлов
function ProgressHeader({ total, progress, notStartedCount, inProgressCount, completedCount }) {
  return (
    <div className="progress-header">
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Всего</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{notStartedCount}</span>
          <span className="stat-label">Не начато</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{inProgressCount}</span>
          <span className="stat-label">В процессе</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{completedCount}</span>
          <span className="stat-label">Выполнено</span>
        </div>
      </div>
      <div className="progress-container">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="progress-text">
          Прогресс: <strong>{progress}%</strong>
        </div>
      </div>
    </div>
  );
}

function QuickActions({ onMarkAllCompleted, onResetAll, onRandomNext, technologies }) {
  const handleExport = () => {
    const dataStr = JSON.stringify(technologies, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'технологии.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="quick-actions">
      <button 
        className="action-btn success"
        onClick={onMarkAllCompleted}
      >
        ✓ Отметить все как выполненные
      </button>
      <button 
        className="action-btn danger"
        onClick={onResetAll}
      >
        ↺ Сбросить все статусы
      </button>
      <button 
        className="action-btn warning"
        onClick={onRandomNext}
      >
        🎲 Случайный выбор
      </button>
      <button 
        className="action-btn outline"
        onClick={handleExport}
      >
        📥 Экспорт данных
      </button>
    </div>
  );
}

function Searh({ onchangesearch }) {
  const [searchText, setSearchText] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);
    onchangesearch(value);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="🔍 Поиск технологий по названию или описанию..."
        value={searchText}
        onChange={handleSearch}
      />
    </div>
  );
}

function RoadmapImporter({ onImportTechnologies }) {
  const [isLoading, setIsLoading] = useState(false);
  const [availableTechs, setAvailableTechs] = useState(10); // Примерное количество
  
  const handleImport = async () => {
    setIsLoading(true);
    try {
      // Имитация загрузки данных из API
      const mockData = [
        { id: 1001, title: "React Hooks", description: "Новый способ работы с состоянием", status: "not-started", notes: "" },
        { id: 1002, title: "Redux Toolkit", description: "Стандартный способ написания Redux", status: "not-started", notes: "" },
        { id: 1003, title: "Next.js", description: "React фреймворк для продакшена", status: "not-started", notes: "" },
        { id: 1004, title: "TypeScript", description: "Типизированный JavaScript", status: "not-started", notes: "" },
        { id: 1005, title: "GraphQL", description: "Язык запросов для API", status: "not-started", notes: "" }
      ];
      
      await new Promise(resolve => setTimeout(resolve, 1000)); // Имитация задержки
      onImportTechnologies(mockData);
      
      // Обновляем количество доступных технологий
      setAvailableTechs(prev => Math.max(0, prev - 5));
    } catch (error) {
      console.error("Ошибка импорта:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="import-section">
      <h3>📥 Импорт технологий из внешнего API</h3>
      <p>Импортируйте популярные технологии из публичного API для быстрого заполнения трекера.</p>
      <div className="api-stats">
        <span>Доступно технологий из API:</span>
        <span className="tech-count-badge">{availableTechs}</span>
      </div>
      <button 
        className={`action-btn import-btn ${isLoading ? 'disabled' : ''}`}
        onClick={handleImport}
        disabled={isLoading || availableTechs === 0}
      >
        {isLoading ? '⏳ Импорт...' : '📥 Импортировать в трекер'}
      </button>
    </div>
  );
}

function BulkStatusEditor({ technologies, onBulkUpdateStatus }) {
  const [selectedTechs, setSelectedTechs] = useState([]);
  const [newStatus, setNewStatus] = useState('in-progress');
  const [showSuccess, setShowSuccess] = useState(false);
  
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedTechs(technologies.map(t => t.id));
    } else {
      setSelectedTechs([]);
    }
  };
  
  const handleSelectTech = (techId) => {
    setSelectedTechs(prev => 
      prev.includes(techId) 
        ? prev.filter(id => id !== techId)
        : [...prev, techId]
    );
  };
  
  const handleApplyStatus = () => {
    if (selectedTechs.length === 0) return;
    
    selectedTechs.forEach(techId => {
      onBulkUpdateStatus(techId, newStatus);
    });
    
    setShowSuccess(true);
    setSelectedTechs([]);
    
    // Скрыть сообщение об успехе через 3 секунды
    setTimeout(() => setShowSuccess(false), 3000);
  };
  
  const getStatusText = (status) => {
    const statusMap = {
      'not-started': 'Не начато',
      'in-progress': 'В процессе',
      'completed': 'Выполнено'
    };
    return statusMap[status] || status;
  };

  return (
    <div className="bulk-edit-section">
      <h3>⚡ Массовое изменение статусов</h3>
      <p>Выберите технологии и установите им новый статус:</p>
      
      <div className="tech-checkboxes">
        <div className="checkbox-item select-all">
          <input
            type="checkbox"
            id="select-all"
            checked={selectedTechs.length === technologies.length && technologies.length > 0}
            onChange={handleSelectAll}
          />
          <label htmlFor="select-all">
            <strong>Выбрать все</strong> ({technologies.length} технологий)
          </label>
        </div>
        
        {technologies.slice(0, 10).map(tech => (
          <div key={tech.id} className="checkbox-item">
            <input
              type="checkbox"
              id={`tech-${tech.id}`}
              checked={selectedTechs.includes(tech.id)}
              onChange={() => handleSelectTech(tech.id)}
            />
            <label htmlFor={`tech-${tech.id}`}>
              <span className={`status-indicator ${tech.status}`}></span>
              {tech.title} <em>({getStatusText(tech.status)})</em>
            </label>
          </div>
        ))}
        
        {technologies.length > 10 && (
          <div className="checkbox-item">
            <span className="more-items">
              ...и еще {technologies.length - 10} технологий
            </span>
          </div>
        )}
      </div>
      
      <div className="status-selector">
        <span>Новый статус для выбранных:</span>
        <select 
          className="status-dropdown"
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value)}
        >
          <option value="not-started">Не начато</option>
          <option value="in-progress">В процессе</option>
          <option value="completed">Выполнено</option>
        </select>
        <button 
          className="action-btn apply-btn"
          onClick={handleApplyStatus}
          disabled={selectedTechs.length === 0}
        >
          ✅ Применить к {selectedTechs.length} элементам
        </button>
      </div>
      
      {showSuccess && (
        <div className="success-message">
          <span>✓</span>
          <span>Статусы успешно обновлены для {selectedTechs.length} технологий</span>
        </div>
      )}
    </div>
  );
}

// Основной компонент Home
function Home({
  technologies,
  onToggleStatus,
  onNotesChange,
  onMarkAllCompleted,
  onResetAll,
  onRandomNext,
  onImportFromApi,
  onBulkUpdateStatus,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [fltr, setFilter] = useState('all');

  const upSearch = (words) => {
    setSearchQuery(words);
  };

  const total = technologies.length;
  const notStartedCount = technologies.filter(t => t.status === 'not-started').length;
  const inProgressCount = technologies.filter(t => t.status === 'in-progress').length;
  const completedCount = technologies.filter(t => t.status === 'completed').length;
  const progress = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  const filteredTechnologies = technologies.filter((tech) => {
    if (fltr !== 'all' && tech.status !== fltr) return false;
    if (!searchQuery) return true;
    
    const q = searchQuery.toLowerCase();
    return (
      tech.title.toLowerCase().includes(q) ||
      tech.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="page">
      <h1 className="app-title">Трекер изучения технологий</h1>

      <Searh onchangesearch={upSearch} />

      <ProgressHeader
        total={total}
        progress={progress}
        notStartedCount={notStartedCount}
        inProgressCount={inProgressCount}
        completedCount={completedCount}
      />

      <QuickActions
        onMarkAllCompleted={onMarkAllCompleted}
        onResetAll={onResetAll}
        onRandomNext={onRandomNext}
        technologies={technologies}
      />

      {/* импорт из внешнего API */}
      <RoadmapImporter onImportTechnologies={onImportFromApi} />

      {/* массовое изменение статусов */}
      <BulkStatusEditor
        technologies={technologies}
        onBulkUpdateStatus={onBulkUpdateStatus}
      />

      {/* Секция текущего статуса */}
      <div className="current-status-section">
        <h3>📊 Текущий статус технологий</h3>
        <div className="status-list">
          {technologies.slice(0, 6).map(tech => {
            const statusIcon = tech.status === 'not-started' ? '⏳' : 
                             tech.status === 'in-progress' ? '⚡' : '✅';
            return (
              <span 
                key={tech.id}
                className={`status-tag ${tech.status}`}
                title={tech.description}
              >
                {statusIcon} {tech.title}
              </span>
            );
          })}
          {technologies.length > 6 && (
            <span className="status-tag more">
              +{technologies.length - 6} ещё...
            </span>
          )}
        </div>
      </div>

      <div className="filters">
        <button
          className={fltr === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('all')}
        >
          Все ({total})
        </button>
        <button
          className={fltr === 'not-started' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('not-started')}
        >
          Не начато ({notStartedCount})
        </button>
        <button
          className={fltr === 'in-progress' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('in-progress')}
        >
          В процессе ({inProgressCount})
        </button>
        <button
          className={fltr === 'completed' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('completed')}
        >
          Выполнено ({completedCount})
        </button>
      </div>

      <p className="app-hint">
        💡 <strong>Совет:</strong> Нажимай на карточку, чтобы переключать статус:
        <br />
        «Не начато» → «В процессе» → «Выполнено»
      </p>

      {filteredTechnologies.length === 0 ? (
        <div className="empty-state">
          <h3>🚫 Технологии не найдены</h3>
          <p>
            {searchQuery || fltr !== 'all' 
              ? 'Попробуйте изменить поисковый запрос или выберите другой фильтр'
              : 'Добавьте первую технологию, используя кнопку "Добавить технологию" в меню'}
          </p>
        </div>
      ) : (
        <div className="cards-grid">
          {filteredTechnologies.map((tech) => (
            <TechnologyCard
              key={tech.id}
              id={tech.id}
              title={tech.title}
              description={tech.description}
              status={tech.status}
              onToggleStatus={() => onToggleStatus(tech.id)}
              notes={tech.notes}
              onNotesChange={onNotesChange}
            />
          ))}
        </div>
      )}
      
      {/* Информационная панель внизу */}
      <div className="info-panel">
        <div className="info-item">
          <span className="info-icon">📊</span>
          <div>
            <strong>Статистика по фильтру:</strong>
            <div>Показано: {filteredTechnologies.length} из {total}</div>
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">⚡</span>
          <div>
            <strong>Быстрые клавиши:</strong>
            <div>Клик по карточке - сменить статус</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;