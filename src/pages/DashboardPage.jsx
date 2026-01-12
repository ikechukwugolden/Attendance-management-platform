// src/pages/DashboardPage.jsx
import React, { useState } from 'react';
import {
  ChartBarIcon,
  CalendarIcon,
  UsersIcon,
  ClockIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ChevronRightIcon,
  PlusIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
} from '@heroicons/react/24/outline';
import SummaryCards from '../components/SummaryCards';
import AttendanceChart from '../components/AttendanceChart';
import RecentActivity from '../components/RecentActivity';
import AttendanceTable from '../components/AttendanceTable';

const DashboardPage = () => {
  const [dateRange, setDateRange] = useState('today');
  const [department, setDepartment] = useState('all');

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'sales', name: 'Sales' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'hr', name: 'Human Resources' },
    { id: 'operations', name: 'Operations' },
  ];

  const dateRanges = [
    { id: 'today', name: 'Today' },
    { id: 'week', name: 'This Week' },
    { id: 'month', name: 'This Month' },
    { id: 'quarter', name: 'This Quarter' },
    { id: 'year', name: 'This Year' },
  ];

  const quickStats = [
    {
      title: 'Average Check-in Time',
      value: '08:52 AM',
      change: '+3 min',
      trend: 'up',
      icon: ClockIcon,
      color: 'bg-blue-500',
    },
    {
      title: 'Average Hours Worked',
      value: '8.7 hrs',
      change: '+0.2 hrs',
      trend: 'up',
      icon: ChartBarIcon,
      color: 'bg-green-500',
    },
    {
      title: 'Overtime This Month',
      value: '142 hrs',
      change: '-12 hrs',
      trend: 'down',
      icon: CalendarIcon,
      color: 'bg-purple-500',
    },
    {
      title: 'Team Satisfaction',
      value: '92%',
      change: '+5%',
      trend: 'up',
      icon: UsersIcon,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-0">
      {/* Header with Welcome */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">
              Good Morning, Admin! 👋
            </h1>
            <p className="text-blue-100">
              Here's what's happening with your team today
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <div className="text-sm text-blue-200">Last updated</div>
            <div className="text-lg font-semibold">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-xl shadow-lg p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date Range
              </label>
              <div className="flex space-x-2">
                {dateRanges.map((range) => (
                  <button
                    key={range.id}
                    onClick={() => setDateRange(range.id)}
                    className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                      dateRange === range.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {range.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              <FunnelIcon className="h-5 w-5 mr-2" />
              More Filters
            </button>
            <button className="flex items-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
              <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <SummaryCards />

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:border-blue-200 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`p-3 ${stat.color} rounded-xl bg-opacity-10`}
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon className="h-6 w-6 text-white" style={{ color: stat.color.replace('bg-', '') }} />
                </div>
                <div className={`flex items-center text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend === 'up' ? (
                    <ArrowUpIcon className="h-4 w-4 mr-1" />
                  ) : (
                    <ArrowDownIcon className="h-4 w-4 mr-1" />
                  )}
                  {stat.change}
                </div>
              </div>
              <h3 className="text-sm font-medium text-gray-600">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Chart Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Attendance Trends</h2>
              <p className="text-sm text-gray-600">Weekly overview</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <div className="h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                <span className="text-xs text-gray-600">Present</span>
              </div>
              <div className="flex items-center">
                <div className="h-3 w-3 rounded-full bg-red-500 mr-2"></div>
                <span className="text-xs text-gray-600">Absent</span>
              </div>
              <div className="flex items-center">
                <div className="h-3 w-3 rounded-full bg-yellow-500 mr-2"></div>
                <span className="text-xs text-gray-600">Late</span>
              </div>
            </div>
          </div>
          <div className="p-6">
            <AttendanceChart />
          </div>
        </div>

        {/* Recent Activity Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
              <p className="text-sm text-gray-600">Latest system events</p>
            </div>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center">
              View All
              <ChevronRightIcon className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="p-6">
            <RecentActivity />
          </div>
        </div>
      </div>

      {/* Department Performance */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Department Performance</h2>
            <p className="text-sm text-gray-600">Attendance rate by department</p>
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500">
            <option>This Week</option>
            <option>This Month</option>
            <option>This Quarter</option>
          </select>
        </div>
        <div className="space-y-4">
          {[
            { department: 'Engineering', attendance: 96, change: '+2.5%', color: 'bg-blue-500' },
            { department: 'Sales', attendance: 92, change: '+1.8%', color: 'bg-green-500' },
            { department: 'Marketing', attendance: 89, change: '-0.5%', color: 'bg-purple-500' },
            { department: 'HR', attendance: 94, change: '+3.2%', color: 'bg-orange-500' },
            { department: 'Operations', attendance: 91, change: '+0.8%', color: 'bg-pink-500' },
          ].map((dept, index) => (
            <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className={`h-10 w-10 ${dept.color} rounded-lg flex items-center justify-center text-white font-semibold mr-4`}>
                  {dept.department.charAt(0)}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{dept.department}</h4>
                  <div className="flex items-center text-sm">
                    <span className={`font-medium ${
                      dept.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {dept.change}
                    </span>
                    <span className="text-gray-500 ml-2">from last week</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-48 bg-gray-200 rounded-full h-2 mr-4">
                  <div 
                    className={`h-2 rounded-full ${dept.color}`}
                    style={{ width: `${dept.attendance}%` }}
                  ></div>
                </div>
                <span className="text-lg font-bold text-gray-900">{dept.attendance}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Attendance Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between">
          <div className="mb-4 sm:mb-0">
            <h2 className="text-lg font-semibold text-gray-900">Today's Attendance</h2>
            <p className="text-sm text-gray-600">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Record
            </button>
            <div className="text-sm">
              <span className="text-gray-600">Live Updates:</span>
              <span className="ml-2 text-green-600 font-medium">Active</span>
            </div>
          </div>
        </div>
        <div className="p-6">
          <AttendanceTable />
        </div>
      </div>

      {/* Upcoming Holidays */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold mb-2">Upcoming Holidays</h2>
              <p className="text-purple-100">Plan your team's schedule</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">3</div>
              <div className="text-sm text-purple-200">This Month</div>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { name: 'New Year\'s Day', date: 'Jan 1', type: 'Public Holiday' },
              { name: 'Martin Luther King Jr. Day', date: 'Jan 15', type: 'Public Holiday' },
              { name: 'Company Retreat', date: 'Jan 20-21', type: 'Company Event' },
            ].map((holiday, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <CalendarIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{holiday.name}</h4>
                    <p className="text-sm text-purple-200">{holiday.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{holiday.date}</div>
                  <div className="text-sm text-purple-200">Starts in 2 weeks</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <UsersIcon className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">Add Team Member</div>
                  <div className="text-sm text-gray-500">Invite new employees</div>
                </div>
              </div>
              <ChevronRightIcon className="h-5 w-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <ArrowDownTrayIcon className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">Export Reports</div>
                  <div className="text-sm text-gray-500">Download attendance data</div>
                </div>
              </div>
              <ChevronRightIcon className="h-5 w-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                  <ChartBarIcon className="h-5 w-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">Generate Insights</div>
                  <div className="text-sm text-gray-500">View analytics</div>
                </div>
              </div>
              <ChevronRightIcon className="h-5 w-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;