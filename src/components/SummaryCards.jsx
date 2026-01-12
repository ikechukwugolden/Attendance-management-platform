// src/components/SummaryCards.jsx
import React from 'react';
import {
  UsersIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from '@heroicons/react/24/outline';

const SummaryCards = () => {
  const cards = [
    {
      title: 'Total Employees',
      value: '156',
      change: '+12%',
      trend: 'up',
      icon: <UsersIcon className="h-6 w-6" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      description: 'Active team members',
    },
    {
      title: 'Present Today',
      value: '142',
      change: '+8%',
      trend: 'up',
      icon: <CheckCircleIcon className="h-6 w-6" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      description: '91% attendance rate',
    },
    {
      title: 'Absent Today',
      value: '8',
      change: '-2%',
      trend: 'down',
      icon: <XCircleIcon className="h-6 w-6" />,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-700',
      description: '5% absent rate',
    },
    {
      title: 'Late Today',
      value: '6',
      change: '+1%',
      trend: 'up',
      icon: <ClockIcon className="h-6 w-6" />,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-700',
      description: '4% late arrivals',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`${card.bgColor} rounded-xl shadow-lg border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300`}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color}`}>
                <div className="text-white">{card.icon}</div>
              </div>
              <div className={`flex items-center text-sm font-medium ${card.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {card.trend === 'up' ? (
                  <ArrowUpIcon className="h-4 w-4 mr-1" />
                ) : (
                  <ArrowDownIcon className="h-4 w-4 mr-1" />
                )}
                {card.change}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">{card.title}</p>
              <div className="flex items-end justify-between mt-2">
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                <div className={`text-xs font-medium px-2 py-1 rounded-full ${card.bgColor} ${card.textColor}`}>
                  {card.description}
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${card.color}`}
                  style={{ 
                    width: card.title === 'Total Employees' ? '100%' : 
                           card.title === 'Present Today' ? '91%' : 
                           card.title === 'Absent Today' ? '5%' : '4%' 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;