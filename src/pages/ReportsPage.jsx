// src/pages/ReportsPage.jsx
import React from 'react';
import { ArrowDownTrayIcon, PrinterIcon } from '@heroicons/react/24/outline';

const ReportsPage = () => {
  const reports = [
    {
      id: 1,
      name: 'Monthly Attendance Report',
      description: 'Detailed monthly attendance summary',
      date: 'Jan 2024',
      size: '2.4 MB',
      type: 'PDF',
    },
    {
      id: 2,
      name: 'Employee Performance',
      description: 'Individual employee attendance analysis',
      date: 'Dec 2023',
      size: '1.8 MB',
      type: 'Excel',
    },
    {
      id: 3,
      name: 'Late Arrivals Report',
      description: 'Analysis of late arrivals pattern',
      date: 'Jan 2024',
      size: '1.2 MB',
      type: 'PDF',
    },
    {
      id: 4,
      name: 'Annual Summary 2023',
      description: 'Complete year attendance overview',
      date: 'Dec 2023',
      size: '5.6 MB',
      type: 'PDF',
    },
  ];

  const stats = [
    { name: 'Total Reports', value: '24' },
    { name: 'This Month', value: '3' },
    { name: 'Pending', value: '2' },
    { name: 'Generated', value: '22' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600">Generate and manage attendance reports</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-medium text-gray-600">{stat.name}</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="mb-8 flex space-x-4">
        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center">
          <PrinterIcon className="h-5 w-5 mr-2" />
          Generate Report
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
          <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
          Export All
        </button>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {reports.map((report) => (
            <div key={report.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">{report.name}</h3>
                  <p className="text-sm text-gray-500">{report.description}</p>
                  <div className="mt-1 flex items-center space-x-4">
                    <span className="text-xs text-gray-500">{report.date}</span>
                    <span className="text-xs text-gray-500">{report.size}</span>
                    <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">
                      {report.type}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600">
                    <ArrowDownTrayIcon className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600">
                    <PrinterIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;