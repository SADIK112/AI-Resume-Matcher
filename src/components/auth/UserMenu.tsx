'use client';

import { useState, useRef, useEffect } from 'react';
import { User, LogOut, Settings, ChevronDown } from 'lucide-react';
// import { useAuth } from '@/contexts/AuthContext';

export default function UserMenu() {
  // const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // if (!user) return null;

  // Get user initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center max-w-xs text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-400"
        id="user-menu"
        aria-haspopup="true"
      >
        <span className="sr-only">Open user menu</span>
        {user.avatar ? (
          <img
            className="w-8 h-8 rounded-full"
            src={user.avatar}
            alt={user.name}
          />
        ) : (
          <div className="flex items-center justify-center w-8 h-8 text-sm font-medium text-white bg-teal-400 rounded-full">
            {getInitials(user.name)}
          </div>
        )}
        <span className="ml-2 text-sm font-medium text-gray-700 truncate max-w-[100px] hidden sm:inline">
          {user.name}
        </span>
        <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
      </button> */}

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-0 z-10 w-48 mt-2 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1" role="menu" aria-orientation="vertical">
            <div className="px-4 py-2 border-b border-gray-100">
              {/* <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p> */}
            </div>
            <a
              href="#"
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              role="menuitem"
            >
              <User className="w-4 h-4 mr-2 text-gray-500" />
              Your Profile
            </a>
            <a
              href="#"
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              role="menuitem"
            >
              <Settings className="w-4 h-4 mr-2 text-gray-500" />
              Settings
            </a>
            <button
              onClick={() => {
                // logout();
                setIsOpen(false);
              }}
              className="flex w-full px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-100"
              role="menuitem"
            >
              <LogOut className="w-4 h-4 mr-2 text-gray-500" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
