
import { useState, useEffect, useCallback } from 'react';
import { Task } from '../types';
import * as api from '../services/mockApiService';
import { useNotification } from '../contexts/NotificationContext';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { addNotification } = useNotification();

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedTasks = await api.getTasks();
      setTasks(fetchedTasks);
    } catch (err: any) {
      setError(err.message);
      addNotification(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [addNotification]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = useCallback(async (title: string, description: string) => {
    try {
      const newTask = await api.createTask(title, description);
      setTasks((prev) => [newTask, ...prev]);
      addNotification('Task created successfully!', 'success');
      return newTask;
    } catch (err: any) {
      addNotification(err.message, 'error');
      throw err;
    }
  }, [addNotification]);

  const updateTask = useCallback(async (taskId: string, updates: Partial<Task>) => {
    try {
      const updatedTask = await api.updateTask(taskId, updates);
      setTasks((prev) => prev.map((t) => (t.id === taskId ? updatedTask : t)));
      addNotification('Task updated successfully!', 'success');
      return updatedTask;
    } catch (err: any) {
      addNotification(err.message, 'error');
      throw err;
    }
  }, [addNotification]);
  
  const toggleTaskCompletion = useCallback(async (task: Task) => {
    try {
      const updatedTask = await api.updateTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updatedTask : t)));
      addNotification(`Task marked as ${updatedTask.completed ? 'complete' : 'incomplete'}.`, 'info');
    } catch (err: any) {
        addNotification(err.message, 'error');
    }
  }, [addNotification]);

  const deleteTask = useCallback(async (taskId: string) => {
    try {
      await api.deleteTask(taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      addNotification('Task deleted successfully!', 'success');
    } catch (err: any) {
      addNotification(err.message, 'error');
      throw err;
    }
  }, [addNotification]);

  return { tasks, loading, error, createTask, updateTask, deleteTask, toggleTaskCompletion, refetch: fetchTasks };
};
