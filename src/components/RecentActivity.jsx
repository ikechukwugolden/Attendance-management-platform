// src/components/RecentActivity.jsx
import React from 'react'
import {
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  PencilIcon,
} from '@heroicons/react/24/outline'

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      user: 'John Doe',
      action: 'checked in',
      time: '9:00 AM',
      icon: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
      date: 'Today',
      status: 'success',
    },
    {
      id: 2,
      user: 'Jane Smith',
      action: 'checked in late',
      time: '9:15 AM',
      icon: <ClockIcon className="h-5 w-5 text-yellow-500" />,
      date: 'Today',
      status: 'warning',
    },
    {
      id: 3,
      user: 'Robert Johnson',
      action: 'marked as absent',
      time: '10:00 AM',
      icon: <XCircleIcon className="h-5 w-5 text-red-500" />,
      date: 'Today',
      status: 'error',
    },
    {
      id: 4,
      user: 'Sarah Williams',
      action: 'updated attendance record',
      time: 'Yesterday',
      icon: <PencilIcon className="h-5 w-5 text-blue-500" />,
      date: 'Yesterday',
      status: 'info',
    },
    {
      id: 5,
      user: 'Mike Brown',
      action: 'checked out',
      time: '5:15 PM',
      icon: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
      date: 'Yesterday',
      status: 'success',
    },
  ]

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {activities.map((activity, activityIdx) => (
          <li key={activity.id}>
            <div className="relative pb-8">
              {activityIdx !== activities.length - 1 ? (
                <span
                  className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                  aria-hidden="true"
                />
              ) : null}
              <div className="relative flex items-start space-x-3">
                <div className="relative">
                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center ring-8 ring-white">
                    {activity.icon}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div>
                    <div className="text-sm">
                      <span className="font-medium text-gray-900">
                        {activity.user}
                      </span>{' '}
                      {activity.action}
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {activity.time} • {activity.date}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RecentActivity