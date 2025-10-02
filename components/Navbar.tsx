
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Role } from '../types';
import { PinIcon, LogoutIcon } from './icons';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
             <PinIcon className="w-8 h-8 text-red-500" />
             <span className="ml-3 font-bold text-xl text-gray-800 dark:text-white">Task Manager</span>
          </div>
          <div className="flex items-center">
            {user && (
              <>
                <div className="text-right mr-4">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{user.email}</p>
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.role === Role.ADMIN ? 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100' : 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                    }`}>
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 text-gray-500 rounded-full hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-indigo-500 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                  aria-label="Logout"
                >
                  <LogoutIcon className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
