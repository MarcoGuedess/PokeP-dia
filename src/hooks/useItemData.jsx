// hooks/useItemData.js
import { useState, useEffect } from 'react';
import { itemService } from '../services/itemService';

export const usePokemonData = () => {
  const [items, setItems] = useState([]);
  const [berries, setBerries] = useState([]);
  const [categories, setCategories] = useState(['all']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [categoriesData, itemsData, berriesData] = await Promise.all([
        itemService.fetchCategories(),
        itemService.fetchItems(),
        itemService.fetchBerries()
      ]);

      setCategories(categoriesData);
      setItems(itemsData);
      setBerries(berriesData);
    } catch (err) {
      setError('Erro ao carregar os dados.');
      console.error('Erro ao buscar dados:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    items,
    berries,
    categories,
    loading,
    error,
    refetch: fetchData
  };
};
