// src/hooks/useTechnologiesApi.js
import { useState, useEffect, useCallback } from 'react';

// Кастомный хук для загрузки "технологий" из внешнего API
// Сейчас используем dummyjson.com/products как источник данных
function useTechnologiesApi() {
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTechnologies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // ⚙️ API — можно поменять на другое при желании
      const response = await fetch(
        'https://dummyjson.com/products?limit=10'
      );

      if (!response.ok) {
        throw new Error(`HTTP ошибка: ${response.status}`);
      }

      const data = await response.json();

      // Преобразуем товары в формат "технологий" для трекера
      const mapped = (data.products || []).map((product) => ({
        // id API нам не подойдёт, дальше мы всё равно создадим свои id
        externalId: product.id,
        title: product.title,
        description: product.description,
        category: product.category,
        // пока просто ставим фиктивную сложность/ресурсы
        difficulty: 'beginner',
        resources: [product.thumbnail],
      }));

      setTechnologies(mapped);
    } catch (err) {
      setError(err.message || 'Ошибка при загрузке технологий');
      console.error('Ошибка загрузки из API:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTechnologies();
  }, [fetchTechnologies]);

  return {
    technologies,
    loading,
    error,
    refetch: fetchTechnologies,
  };
}

export default useTechnologiesApi;
