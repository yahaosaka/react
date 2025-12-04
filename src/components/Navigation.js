// src/components/Navigation.js
import { Link, useLocation } from 'react-router-dom';
import { IconButton, Tooltip } from '@mui/material';
import { DarkMode, LightMode } from '@mui/icons-material';

function Navigation({ themeMode, onToggleTheme }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="main-navigation">
      <div className="nav-brand">
        <Link to="/">
          <h2>Фо вотофо</h2>
        </Link>
      </div>

      <div className="nav-right">
        <ul className="nav-menu">
          <li>
            <Link
              to="/"
              className={isActive('/') ? 'active' : ''}
            >
              Главная
            </Link>
          </li>
          <li>
            <Link
              to="/technologies"
              className={isActive('/technologies') ? 'active' : ''}
            >
              Все технологии
            </Link>
          </li>
          <li>
            <Link
              to="/add-technology"
              className={isActive('/add-technology') ? 'active' : ''}
            >
              Добавить
            </Link>
          </li>
          <li>
            <Link
              to="/statistics"
              className={isActive('/statistics') ? 'active' : ''}
            >
              Статистика
            </Link>
          </li>
          <li>
            <Link
              to="/deadlines"
              className={isActive('/deadlines') ? 'active' : ''}
            >
              Дедлайны
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard"
              className={isActive('/dashboard') ? 'active' : ''}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/data"
              className={isActive('/data') ? 'active' : ''}
            >
              Импорт/экспорт
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={isActive('/contact') ? 'active' : ''}
            >
              Контакты
            </Link>
          </li>
          <li>
            <Link
              to="/settings"
              className={isActive('/settings') ? 'active' : ''}
            >
              Настройки
            </Link>
          </li>
        </ul>

        <Tooltip

        >
          <IconButton onClick={onToggleTheme} color="inherit">
            {themeMode === 'light' ? <DarkMode /> : <LightMode />}
          </IconButton>
        </Tooltip>
      </div>
    </nav>
  );
}

export default Navigation;
