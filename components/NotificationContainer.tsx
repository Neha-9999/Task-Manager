
import React from 'react';
import { Notification } from '../types';
import { CheckCircleIcon, ExclamationIcon, InfoIcon, XIcon } from './icons';

interface NotificationContainerProps {
  notifications: Notification[];
  onRemove: (id: number) => void;
}

const icons = {
  success: <CheckCircleIcon className="w-6 h-6 text-green-500" />,
  error: <ExclamationIcon className="w-6 h-6 text-red-500" />,
  info: <InfoIcon className="w-6 h-6 text-blue-500" />,
};

const bgColors = {
  success: 'bg-green-50 dark:bg-green-900 border-green-400 dark:border-green-600',
  error: 'bg-red-50 dark:bg-red-900 border-red-400 dark:border-red-600',
  info: 'bg-blue-50 dark:bg-blue-900 border-blue-400 dark:border-blue-600',
};

const NotificationContainer: React.FC<NotificationContainerProps> = ({ notifications, onRemove }) => {
  return (
    <div className="fixed top-5 right-5 z-50 w-full max-w-sm space-y-3">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`rounded-lg shadow-lg p-4 flex items-start border-l-4 ${bgColors[notification.type]} animate-slide-in`}
        >
          <div className="flex-shrink-0">{icons[notification.type]}</div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-gray-900 dark:text-white">{notification.message}</p>
          </div>
          <div className="ml-4 flex-shrink-0">
            <button
              onClick={() => onRemove(notification.id)}
              className="inline-flex rounded-md p-1 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <span className="sr-only">Close</span>
              <XIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      ))}
       <style>{`
        @keyframes slide-in {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slide-in { animation: slide-in 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default NotificationContainer;
