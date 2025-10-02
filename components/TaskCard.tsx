
import React from 'react';
import { Task } from '../types';
import { EditIcon, DeleteIcon, CheckCircleIcon, CircleIcon } from './icons';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onToggleComplete }) => {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-lg ${task.completed ? 'opacity-60' : ''}`}>
      <div>
        <div className="flex justify-between items-start">
            <h3 className={`text-lg font-bold text-gray-900 dark:text-white mb-2 ${task.completed ? 'line-through' : ''}`}>{task.title}</h3>
            <button 
                onClick={() => onToggleComplete(task)} 
                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
            >
                {task.completed ? <CheckCircleIcon className="w-6 h-6 text-green-500" /> : <CircleIcon className="w-6 h-6 text-gray-400" />}
            </button>
        </div>
        <p className={`text-gray-600 dark:text-gray-400 text-sm ${task.completed ? 'line-through' : ''}`}>{task.description || 'No description provided.'}</p>
      </div>
      <div className="flex justify-end items-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={() => onEdit(task)}
          className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
          aria-label="Edit Task"
        >
          <EditIcon className="w-5 h-5" />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 ml-2 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
          aria-label="Delete Task"
        >
          <DeleteIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
