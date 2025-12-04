// src/pages/Contact.js
import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
} from '@mui/material';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Укажите имя';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Укажите email';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Некорректный email';
    }
    if (!message.trim() || message.trim().length < 10) {
      newErrors.message = 'Сообщение должно быть длиной от 10 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess('');

    if (!validate()) return;

    // тут могла бы быть отправка на бекенд
    setSuccess('Сообщение успешно отправлено!');

    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <Box className="page" sx={{ maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Контакты
      </Typography>
      <Typography variant="body1" gutterBottom>
        Есть вопросы или предложения по трекеру технологий? Напишите мне.
      </Typography>

      {success && (
        <Alert
          severity="success"
          sx={{ mb: 2 }}
          onClose={() => setSuccess('')}
        >
          {success}
        </Alert>
      )}

      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        <TextField
          label="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={!!errors.name}
          helperText={errors.name}
        />

        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={!!errors.email}
          helperText={errors.email}
        />

        <TextField
          label="Сообщение"
          multiline
          minRows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          error={!!errors.message}
          helperText={errors.message}
        />

        <Button type="submit" variant="contained">
          Отправить
        </Button>
      </Box>
    </Box>
  );
}

export default Contact;
