
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import { useTasks } from '../hooks/useTasks';
import { Task } from '../types';
import { PlusIcon } from '../components/icons';

const DashboardPage: React.FC = () => {
  const { tasks, loading, error, createTask, updateTask, deleteTask, toggleTaskCompletion } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = async (title: string, description: string) => {
    if (editingTask) {
      await updateTask(editingTask.id, { title, description });
    } else {
      await createTask(title, description);
    }
    handleCloseModal();
  };
  
  const handleDeleteTask = async (taskId: string) => {
    if(window.confirm('Are you sure you want to delete this task?')) {
        await deleteTask(taskId);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">My Tasks</h1>
          <button
            onClick={handleOpenCreateModal}
            className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            New Task
          </button>
        </div>

        {loading && <p className="text-center text-gray-600 dark:text-gray-400">Loading tasks...</p>}
        {error && <p className="text-center text-red-500">Error: {error}</p>}
        
        {!loading && !error && tasks.length === 0 && (
          <div className="text-center py-16 px-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">No tasks yet!</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by creating a new task.</p>
            <div className="mt-6">
              <button
                type="button"
                onClick={handleOpenCreateModal}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                Create New Task
              </button>
            </div>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {tasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onEdit={handleOpenEditModal} 
              onDelete={handleDeleteTask}
              onToggleComplete={toggleTaskCompletion}
            />
          ))}
        </div>
      </main>
      
      {isModalOpen && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
          task={editingTask}
        />
      )}
    </div>
  );
};

export default DashboardPage;
