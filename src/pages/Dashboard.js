// src/pages/Dashboard.js
import React from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Tabs,
  Tab,
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemText,
  LinearProgress,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function Dashboard({ technologies }) {
  const [tabValue, setTabValue] = React.useState(0);
  const [notificationCount] = React.useState(3); // фиктивные уведомления

  const stats = {
    total: technologies.length,
    completed: technologies.filter((t) => t.status === 'completed').length,
    inProgress: technologies.filter((t) => t.status === 'in-progress').length,
    notStarted: technologies.filter((t) => t.status === 'not-started').length,
  };

  const completionPercentage =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const handleTabChange = (_event, newValue) => {
    setTabValue(newValue);
  };

  // категории могут быть undefined → подставляем "other"
  const allCategories = technologies
    .map((t) => t.category || 'other')
    .filter(Boolean);
  const uniqueCategories = [...new Set(allCategories)];

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Верхняя панель */}
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Панель управления технологиями
          </Typography>

          <IconButton color="inherit">
            <Badge badgeContent={notificationCount} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Вкладки */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Обзор" />
          <Tab label="Статистика" />
        </Tabs>
      </Box>

      {/* Вкладка "Обзор" */}
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {/* Завершено */}
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CheckCircleIcon color="success" sx={{ mr: 1 }} />
                  <Typography color="text.secondary" variant="body2">
                    Завершено
                  </Typography>
                </Box>
                <Typography variant="h4">{stats.completed}</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* В процессе */}
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <ScheduleIcon color="warning" sx={{ mr: 1 }} />
                  <Typography color="text.secondary" variant="body2">
                    В процессе
                  </Typography>
                </Box>
                <Typography variant="h4">{stats.inProgress}</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Не начато */}
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <TrendingUpIcon color="info" sx={{ mr: 1 }} />
                  <Typography color="text.secondary" variant="body2">
                    Не начато
                  </Typography>
                </Box>
                <Typography variant="h4">{stats.notStarted}</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Общий прогресс */}
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="text.secondary" variant="body2" gutterBottom>
                  Общий прогресс
                </Typography>
                <Typography variant="h4" gutterBottom>
                  {completionPercentage}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={completionPercentage}
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </CardContent>
            </Card>
          </Grid>

          {/* Недавно добавленные */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Недавно добавленные
                </Typography>
                {technologies.length === 0 ? (
                  <Typography color="text.secondary">
                    Пока нет технологий.
                  </Typography>
                ) : (
                  <List>
                    {technologies
                      .slice(-5)
                      .reverse()
                      .map((tech) => (
                        <ListItem key={tech.id}>
                          <ListItemText
                            primary={tech.title}
                            secondary={tech.category || 'Без категории'}
                          />
                        </ListItem>
                      ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* По категориям */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  По категориям
                </Typography>
                {uniqueCategories.length === 0 ? (
                  <Typography color="text.secondary">
                    Категории пока не заданы.
                  </Typography>
                ) : (
                  <List>
                    {uniqueCategories.map((category) => {
                      const count = technologies.filter(
                        (t) => (t.category || 'other') === category
                      ).length;

                      return (
                        <ListItem key={category}>
                          <ListItemText
                            primary={category}
                            secondary={`${count} технологий`}
                          />
                        </ListItem>
                      );
                    })}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Вкладка "Статистика" */}
      <TabPanel value={tabValue} index={1}>
        <Typography variant="h4" gutterBottom>
          Детальная статистика
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Общая информация
                </Typography>
                <Typography>Всего технологий: {stats.total}</Typography>
                <Typography>Завершено: {stats.completed}</Typography>
                <Typography>В процессе: {stats.inProgress}</Typography>
                <Typography>Не начато: {stats.notStarted}</Typography>
                <Typography sx={{ mt: 2 }}>
                  Процент выполнения: {completionPercentage}%
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>
    </Box>
  );
}

export default Dashboard;
