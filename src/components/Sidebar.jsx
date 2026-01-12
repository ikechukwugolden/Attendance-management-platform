// src/components/Sidebar.jsx
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom'; // Added useNavigate import
import {
  HomeIcon,
  CalendarIcon,
  ChartBarIcon,
  UsersIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  BellIcon,
  QuestionMarkCircleIcon,
  ArrowLeftOnRectangleIcon,
  ChevronRightIcon,
  ChevronDoubleRightIcon,
  FireIcon,
  SparklesIcon,
  BuildingOfficeIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase.js';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeHover, setActiveHover] = useState(null);
  const navigate = useNavigate();

  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: HomeIcon,
      badge: '',
      description: 'Overview & analytics',
    },
    {
      name: 'Attendance',
      href: '/attendance',
      icon: CalendarIcon,
      badge: '3',
      description: 'Track & manage attendance',
    },
    {
      name: 'Reports',
      href: '/reports',
      icon: ChartBarIcon,
      badge: 'New',
      description: 'Generate insights',
    },
    {
      name: 'Employees',
      href: '/employees',
      icon: UsersIcon,
      badge: '',
      description: 'Team management',
    },
    {
      name: 'Documents',
      href: '/documents',
      icon: DocumentTextIcon,
      badge: '',
      description: 'Files & records',
    },
    {
      name: 'Schedule',
      href: '/schedule',
      icon: ClockIcon,
      badge: '',
      description: 'Time tracking',
    },
    {
      name: 'Settings',
      href: '/settings',
      icon: Cog6ToothIcon,
      badge: '',
      description: 'System configuration',
    },
  ];

  const quickActions = [
    {
      name: 'Quick Clock-in',
      icon: ClockIcon,
      color: 'bg-green-100 text-green-700',
      action: () => console.log('Quick clock-in'),
    },
    {
      name: 'Add Employee',
      icon: UsersIcon,
      color: 'bg-blue-100 text-blue-700',
      action: () => navigate('/employees?action=add'),
    },
    {
      name: 'Generate Report',
      icon: ChartBarIcon,
      color: 'bg-purple-100 text-purple-700',
      action: () => navigate('/reports?action=generate'),
    },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-gray-900/50 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 flex flex-col transition-all duration-300 ease-in-out ${
          collapsed ? 'w-20' : 'w-64'
        } ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 bg-white border-r border-gray-100 shadow-xl`}
      >
        {/* Logo and Toggle */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <NavLink 
            to="/dashboard" 
            className={`flex items-center space-x-3 ${collapsed ? 'justify-center w-full' : ''}`}
          >
            <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
              <BuildingOfficeIcon className="h-6 w-6 text-white" />
            </div>
            {!collapsed && (
              <div>
                <h2 className="text-lg font-bold text-gray-900">AttendFlow</h2>
                <p className="text-xs text-gray-500">Pro Edition</p>
              </div>
            )}
          </NavLink>
          
          {!collapsed && (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700"
            >
              <ChevronDoubleRightIcon className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Collapsed Toggle Button */}
        {collapsed && (
          <div className="p-4 border-b border-gray-100 flex justify-center">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* User Profile */}
        {!collapsed && (
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">Admin User</p>
                <p className="text-xs text-gray-500 truncate">admin@attendflow.com</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900">156</p>
                <p className="text-xs text-gray-500">Employees</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-green-600">91%</p>
                <p className="text-xs text-gray-500">Attendance</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-blue-600">3</p>
                <p className="text-xs text-gray-500">Alerts</p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        {!collapsed && (
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Quick Actions
            </h3>
            <div className="space-y-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className={`w-full flex items-center px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors group ${action.color}`}
                  onMouseEnter={() => setActiveHover(`action-${index}`)}
                  onMouseLeave={() => setActiveHover(null)}
                >
                  <div className={`p-2 rounded-lg ${action.color.split(' ')[0]} bg-opacity-20 mr-3`}>
                    <action.icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">{action.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4 sidebar-scroll">
          <nav className="px-3 space-y-1">
            <div className={`text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 ${collapsed ? 'text-center' : 'px-3'}`}>
              {collapsed ? '•••' : 'Navigation'}
            </div>
            
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `group flex items-center rounded-xl transition-all duration-200 ${
                      collapsed 
                        ? 'justify-center p-3' 
                        : 'px-3 py-3'
                    } ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-600 text-blue-700 shadow-sm'
                        : 'hover:bg-gray-50 text-gray-700 hover:text-gray-900'
                    }`
                  }
                  onClick={() => setSidebarOpen(false)}
                  onMouseEnter={() => setActiveHover(item.name)}
                  onMouseLeave={() => setActiveHover(null)}
                >
                  <div className="relative">
                    <Icon
                      className={`transition-transform ${
                        collapsed ? 'h-6 w-6' : 'h-5 w-5 mr-3'
                      } ${activeHover === item.name ? 'scale-110' : ''}`}
                    />
                    {item.badge && !collapsed && (
                      <span className={`absolute -top-1 -right-1 px-1.5 py-0.5 text-xs rounded-full ${
                        item.badge === 'New' 
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white' 
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                  
                  {!collapsed && (
                    <div className="flex-1 flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium">{item.name}</span>
                        {activeHover === item.name && (
                          <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                        )}
                      </div>
                      {activeHover === item.name && (
                        <ChevronRightIcon className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Collapsed Navigation Icons */}
          {collapsed && (
            <div className="mt-8 space-y-4">
              {navigation.slice(0, 4).map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                      `flex justify-center p-3 rounded-xl transition-all ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                      }`
                    }
                    onClick={() => setSidebarOpen(false)}
                  >
                    <div className="relative">
                      <Icon className="h-6 w-6" />
                      {item.badge && (
                        <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                      )}
                    </div>
                  </NavLink>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Section */}
        <div className={`border-t border-gray-100 ${collapsed ? 'p-3' : 'p-4'}`}>
          {/* Support & Help */}
          {!collapsed && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Support
                </h3>
                <SparklesIcon className="h-4 w-4 text-amber-500" />
              </div>
              <div className="space-y-2">
                <button 
                  onClick={() => navigate('/help')}
                  className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <QuestionMarkCircleIcon className="h-5 w-5 text-gray-400 mr-3" />
                  Help Center
                </button>
                <button 
                  onClick={() => navigate('/notifications')}
                  className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <BellIcon className="h-5 w-5 text-gray-400 mr-3" />
                  Notifications
                  <span className="ml-auto h-2 w-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
            </div>
          )}

          {/* Logout */}
          <button
            onClick={handleLogout}
            className={`w-full flex items-center ${
              collapsed 
                ? 'justify-center p-3 rounded-xl hover:bg-red-50 text-gray-500 hover:text-red-600' 
                : 'px-3 py-2 rounded-lg hover:bg-red-50 text-gray-700 hover:text-red-600'
            } transition-colors`}
          >
            <ArrowLeftOnRectangleIcon className={`${collapsed ? 'h-6 w-6' : 'h-5 w-5 mr-3'}`} />
            {!collapsed && <span className="text-sm font-medium">Logout</span>}
          </button>

          {/* Version Info */}
          {!collapsed && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Version 2.1.0</p>
                  <div className="flex items-center mt-1">
                    <FireIcon className="h-3 w-3 text-orange-500 mr-1" />
                    <span className="text-xs text-gray-400">All systems operational</span>
                  </div>
                </div>
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          )}
          
          {/* Collapsed Status */}
          {collapsed && (
            <div className="flex justify-center mt-2">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;