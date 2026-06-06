import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

export function useStorage<T extends { id: string }>(key: string, initialData: T[] = []) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  // Load data from AsyncStorage
  const loadData = async () => {
    try {
      setLoading(true);
      const jsonValue = await AsyncStorage.getItem(key);
      if (jsonValue !== null) {
        setData(JSON.parse(jsonValue));
      } else {
        // Initialize with default/initial data
        await AsyncStorage.setItem(key, JSON.stringify(initialData));
        setData(initialData);
      }
    } catch (e) {
      console.error(`Error loading storage for key: ${key}`, e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [key]);

  // Create (Add item)
  const addItem = async (item: T) => {
    try {
      const updated = [item, ...data];
      await AsyncStorage.setItem(key, JSON.stringify(updated));
      setData(updated);
      return { success: true };
    } catch (e) {
      console.error(`Error adding item to key: ${key}`, e);
      return { success: false, error: e };
    }
  };

  // Update item
  const updateItem = async (id: string, updatedFields: Partial<T>) => {
    try {
      const updated = data.map((item) => {
        if (item.id === id) {
          return { ...item, ...updatedFields };
        }
        return item;
      });
      await AsyncStorage.setItem(key, JSON.stringify(updated));
      setData(updated);
      return { success: true };
    } catch (e) {
      console.error(`Error updating item for key: ${key}`, e);
      return { success: false, error: e };
    }
  };

  // Delete item
  const deleteItem = async (id: string) => {
    try {
      const updated = data.filter((item) => item.id !== id);
      await AsyncStorage.setItem(key, JSON.stringify(updated));
      setData(updated);
      return { success: true };
    } catch (e) {
      console.error(`Error deleting item from key: ${key}`, e);
      return { success: false, error: e };
    }
  };

  // Refresh
  const refresh = async () => {
    await loadData();
  };

  return { data, loading, addItem, updateItem, deleteItem, refresh };
}
