// src/components/AttendanceTable.jsx
import React, { useState } from 'react'
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '@heroicons/react/24/outline'

const AttendanceTable = () => {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })

  const attendanceData = [
    {
      id: 1,
      employeeId: 'EMP001',
      name: 'John Doe',
      date: '2024-01-15',
      checkIn: '09:00 AM',
      checkOut: '05:30 PM',
      status: 'Present',
      hours: '8.5',
    },
    {
      id: 2,
      employeeId: 'EMP002',
      name: 'Jane Smith',
      date: '2024-01-15',
      checkIn: '09:15 AM',
      checkOut: '05:45 PM',
      status: 'Late',
      hours: '8.5',
    },
    {
      id: 3,
      employeeId: 'EMP003',
      name: 'Robert Johnson',
      date: '2024-01-15',
      checkIn: '10:00 AM',
      checkOut: '04:30 PM',
      status: 'Half Day',
      hours: '6.5',
    },
    {
      id: 4,
      employeeId: 'EMP004',
      name: 'Sarah Williams',
      date: '2024-01-15',
      checkIn: '-',
      checkOut: '-',
      status: 'Absent',
      hours: '0',
    },
    {
      id: 5,
      employeeId: 'EMP005',
      name: 'Mike Brown',
      date: '2024-01-15',
      checkIn: '08:45 AM',
      checkOut: '05:15 PM',
      status: 'Present',
      hours: '8.5',
    },
  ]

  const getStatusBadge = (status) => {
    const colors = {
      Present: 'bg-green-100 text-green-800',
      Absent: 'bg-red-100 text-red-800',
      Late: 'bg-yellow-100 text-yellow-800',
      'Half Day': 'bg-blue-100 text-blue-800',
    }
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status]}`}>
        {status}
      </span>
    )
  }

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc',
    })
  }

  const filteredData = attendanceData
    .filter((row) => {
      const matchesSearch = 
        row.name.toLowerCase().includes(search.toLowerCase()) ||
        row.employeeId.toLowerCase().includes(search.toLowerCase())
      const matchesFilter = 
        statusFilter === 'all' || row.status === statusFilter
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      if (sortConfig.key) {
        const aValue = a[sortConfig.key]
        const bValue = b[sortConfig.key]
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1
      }
      return 0
    })

  const SortIcon = ({ column }) => (
    <button onClick={() => handleSort(column)} className="ml-1">
      {sortConfig.key === column && sortConfig.direction === 'asc' ? (
        <ChevronUpIcon className="h-4 w-4" />
      ) : (
        <ChevronDownIcon className="h-4 w-4" />
      )}
    </button>
  )

  return (
    <div className="overflow-x-auto">
      {/* Search and Filter Bar */}
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
            <option value="Half Day">Half Day</option>
          </select>
          
          <button className="flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <FunnelIcon className="h-5 w-5 text-gray-500 mr-2" />
            Filters
          </button>
        </div>
      </div>

      {/* Table */}
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <div className="flex items-center">
                Employee ID
                <SortIcon column="employeeId" />
              </div>
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <div className="flex items-center">
                Name
                <SortIcon column="name" />
              </div>
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Check In
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Check Out
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Hours
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {filteredData.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{row.employeeId}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-700 font-medium">
                        {row.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">{row.name}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {row.date}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {row.checkIn}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {row.checkOut}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {getStatusBadge(row.status)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {row.hours}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Table Footer */}
      <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredData.length} of {attendanceData.length} records
          </div>
          <div className="flex space-x-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm bg-blue-50 text-blue-700 border-blue-200">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AttendanceTable