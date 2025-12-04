// src/components/SimpleTechCard.jsx
import React from 'react';
import {
  Card,
  CardContent,
  Chip,
  Typography,
  Box,
} from '@mui/material';

function SimpleTechCard({ technology }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in-progress':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Завершено';
      case 'in-progress':
        return 'В процессе';
      default:
        return 'Не начато';
    }
  };

  const formattedDeadline = technology.deadline
    ? technology.deadline.split('-').reverse().join('.')
    : null;

  return (
    <Card sx={{ maxWidth: 320, m: 1 }}>
      <CardContent>
        <Typography variant="h6" component="h3" gutterBottom>
          {technology.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 1 }}
        >
          {technology.description}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            label={getStatusText(technology.status)}
            color={getStatusColor(technology.status)}
            size="small"
          />
          {formattedDeadline && (
            <Chip
              label={`до ${formattedDeadline}`}
              variant="outlined"
              size="small"
            />
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export default SimpleTechCard;

