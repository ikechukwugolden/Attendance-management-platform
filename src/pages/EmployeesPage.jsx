// src/pages/EmployeesPage.jsx
import React, { useState } from 'react';
import {
  UsersIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  CalendarIcon,
  BuildingOfficeIcon,
  ChevronDownIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  UserPlusIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';

const EmployeesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const departments = [
    { id: 'all', name: 'All Departments', count: 156 },
    { id: 'engineering', name: 'Engineering', count: 45, color: 'bg-blue-500' },
    { id: 'sales', name: 'Sales', count: 32, color: 'bg-green-500' },
    { id: 'marketing', name: 'Marketing', count: 28, color: 'bg-purple-500' },
    { id: 'hr', name: 'Human Resources', count: 12, color: 'bg-pink-500' },
    { id: 'operations', name: 'Operations', count: 24, color: 'bg-orange-500' },
    { id: 'finance', name: 'Finance', count: 15, color: 'bg-emerald-500' },
  ];

  const statuses = [
    { id: 'all', name: 'All Status', color: 'gray' },
    { id: 'active', name: 'Active', color: 'green' },
    { id: 'on-leave', name: 'On Leave', color: 'yellow' },
    { id: 'inactive', name: 'Inactive', color: 'red' },
  ];

  const employees = [
    {
      id: 1,
      name: 'John Doe',
      position: 'Senior Software Engineer',
      department: 'Engineering',
      email: 'john.doe@company.com',
      phone: '+1 (555) 123-4567',
      hireDate: '2022-03-15',
      status: 'active',
      avatarColor: 'bg-blue-500',
      attendance: 96,
      location: 'New York, NY',
      skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
    },
    {
      id: 2,
      name: 'Jane Smith',
      position: 'Sales Manager',
      department: 'Sales',
      email: 'jane.smith@company.com',
      phone: '+1 (555) 987-6543',
      hireDate: '2021-08-22',
      status: 'active',
      avatarColor: 'bg-green-500',
      attendance: 92,
      location: 'San Francisco, CA',
      skills: ['Sales Strategy', 'CRM', 'Negotiation', 'Leadership'],
    },
    {
      id: 3,
      name: 'Robert Johnson',
      position: 'Marketing Director',
      department: 'Marketing',
      email: 'robert.j@company.com',
      phone: '+1 (555) 456-7890',
      hireDate: '2020-11-30',
      status: 'on-leave',
      avatarColor: 'bg-purple-500',
      attendance: 88,
      location: 'Chicago, IL',
      skills: ['Digital Marketing', 'SEO', 'Content Strategy', 'Analytics'],
    },
    {
      id: 4,
      name: 'Sarah Williams',
      position: 'HR Manager',
      department: 'Human Resources',
      email: 'sarah.w@company.com',
      phone: '+1 (555) 234-5678',
      hireDate: '2023-01-10',
      status: 'active',
      avatarColor: 'bg-pink-500',
      attendance: 94,
      location: 'Austin, TX',
      skills: ['Recruitment', 'Employee Relations', 'Training', 'Compliance'],
    },
    {
      id: 5,
      name: 'Michael Brown',
      position: 'DevOps Engineer',
      department: 'Engineering',
      email: 'michael.b@company.com',
      phone: '+1 (555) 345-6789',
      hireDate: '2022-06-18',
      status: 'active',
      avatarColor: 'bg-blue-600',
      attendance: 98,
      location: 'Seattle, WA',
      skills: ['Docker', 'Kubernetes', 'CI/CD', 'Linux'],
    },
    {
      id: 6,
      name: 'Emily Davis',
      position: 'Operations Analyst',
      department: 'Operations',
      email: 'emily.d@company.com',
      phone: '+1 (555) 876-5432',
      hireDate: '2023-03-05',
      status: 'inactive',
      avatarColor: 'bg-orange-500',
      attendance: 85,
      location: 'Boston, MA',
      skills: ['Process Improvement', 'Data Analysis', 'Project Management', 'Excel'],
    },
    {
      id: 7,
      name: 'David Wilson',
      position: 'Financial Analyst',
      department: 'Finance',
      email: 'david.w@company.com',
      phone: '+1 (555) 765-4321',
      hireDate: '2021-12-01',
      status: 'active',
      avatarColor: 'bg-emerald-500',
      attendance: 95,
      location: 'Miami, FL',
      skills: ['Financial Modeling', 'Excel', 'Budgeting', 'Reporting'],
    },
    {
      id: 8,
      name: 'Lisa Anderson',
      position: 'UX Designer',
      department: 'Engineering',
      email: 'lisa.a@company.com',
      phone: '+1 (555) 654-3210',
      hireDate: '2022-09-14',
      status: 'on-leave',
      avatarColor: 'bg-indigo-500',
      attendance: 90,
      location: 'Portland, OR',
      skills: ['Figma', 'UI/UX', 'Prototyping', 'User Research'],
    },
  ];

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = 
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = 
      selectedDepartment === 'all' || employee.department.toLowerCase() === selectedDepartment;
    
    const matchesStatus = 
      selectedStatus === 'all' || employee.status === selectedStatus;
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const config = {
      active: { color: 'bg-green-100 text-green-800', icon: CheckCircleIcon },
      'on-leave': { color: 'bg-yellow-100 text-yellow-800', icon: ClockIcon },
      inactive: { color: 'bg-red-100 text-red-800', icon: XCircleIcon },
    };
    
    const { color, icon: Icon } = config[status];
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {status === 'active' ? 'Active' : status === 'on-leave' ? 'On Leave' : 'Inactive'}
      </span>
    );
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setShowAddModal(true);
  };

  const handleDelete = (employee) => {
    setSelectedEmployee(employee);
    setShowDeleteModal(true);
  };

  const handleView = (employee) => {
    setSelectedEmployee(employee);
    // Navigate to employee detail page or show details modal
    console.log('View employee:', employee);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
          <p className="text-gray-600">Manage your team members and their information</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center">
            <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
            Export
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-medium hover:from-blue-700 hover:to-indigo-700 flex items-center shadow-lg hover:shadow-xl"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Employee
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {departments.slice(1).map((dept) => (
          <div key={dept.id} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{dept.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{dept.count}</p>
              </div>
              <div className={`h-12 w-12 ${dept.color} rounded-xl flex items-center justify-center`}>
                <UsersIcon className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Avg. Attendance</span>
                <span className="font-semibold text-green-600">94%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
                <div 
                  className={`h-full ${dept.color}`}
                  style={{ width: '94%' }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Employees
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Name, position, or email..."
              />
            </div>
          </div>

          {/* Department Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Department
            </label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name} ({dept.count})
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {statuses.map((status) => (
                <option key={status.id} value={status.id}>
                  {status.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Additional Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <FunnelIcon className="h-5 w-5 mr-2" />
            More Filters
          </button>
          <button 
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <ArrowPathIcon className="h-5 w-5 mr-2" />
            {viewMode === 'grid' ? 'List View' : 'Grid View'}
          </button>
          <div className="text-sm text-gray-500">
            {filteredEmployees.length} of {employees.length} employees
          </div>
        </div>
      </div>

      {/* Employees Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEmployees.map((employee) => (
            <div key={employee.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300">
              {/* Employee Header */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`h-14 w-14 ${employee.avatarColor} rounded-xl flex items-center justify-center text-white text-xl font-bold`}>
                    {employee.name.charAt(0)}
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusBadge(employee.status)}
                  </div>
                </div>
                
                {/* Employee Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{employee.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{employee.position}</p>
                  <div className="flex items-center mt-2">
                    <BuildingOfficeIcon className="h-4 w-4 text-gray-400 mr-1" />
                    <span className="text-sm text-gray-500">{employee.department}</span>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <EnvelopeIcon className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="truncate">{employee.email}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPinIcon className="h-4 w-4 text-gray-400 mr-2" />
                    <span>{employee.location}</span>
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-4">
                  <div className="flex flex-wrap gap-1">
                    {employee.skills.slice(0, 3).map((skill, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {skill}
                      </span>
                    ))}
                    {employee.skills.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        +{employee.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats and Actions */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600">Attendance</div>
                    <div className="text-lg font-bold text-gray-900">{employee.attendance}%</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleView(employee)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                      title="View Details"
                    >
                      <EyeIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleEdit(employee)}
                      className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                      title="Edit"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(employee)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Attendance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEmployees.map((employee) => (
                  <tr key={employee.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`h-10 w-10 ${employee.avatarColor} rounded-lg flex items-center justify-center text-white font-bold mr-3`}>
                          {employee.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                          <div className="text-sm text-gray-500">{employee.position}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`h-2 w-2 ${departments.find(d => d.id === employee.department.toLowerCase())?.color || 'bg-gray-400'} rounded-full mr-2`}></div>
                        <span className="text-sm text-gray-900">{employee.department}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(employee.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                          <div 
                            className={`h-2 rounded-full ${
                              employee.attendance >= 90 ? 'bg-green-500' :
                              employee.attendance >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${employee.attendance}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">{employee.attendance}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-1">
                        <div className="flex items-center text-sm text-gray-900">
                          <EnvelopeIcon className="h-4 w-4 text-gray-400 mr-2" />
                          {employee.email}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <PhoneIcon className="h-4 w-4 text-gray-400 mr-2" />
                          {employee.phone}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleView(employee)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <EyeIcon className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleEdit(employee)}
                          className="text-green-600 hover:text-green-900"
                        >
                          <PencilIcon className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(employee)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between bg-white rounded-xl shadow-lg p-4 border border-gray-100">
        <div className="text-sm text-gray-700">
          Showing <span className="font-medium">1</span> to <span className="font-medium">{filteredEmployees.length}</span> of{' '}
          <span className="font-medium">{employees.length}</span> employees
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50">
            Previous
          </button>
          <button className="px-3 py-2 border border-blue-600 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
            1
          </button>
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
            2
          </button>
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
            3
          </button>
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
            Next
          </button>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
          <div className="relative bg-white rounded-xl shadow-xl p-8 max-w-2xl w-full mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {selectedEmployee ? 'Edit Employee' : 'Add New Employee'}
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedEmployee(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircleIcon className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Form would go here */}
              <p className="text-gray-600 text-center py-8">
                Employee form implementation would go here...
              </p>
              
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setSelectedEmployee(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                  {selectedEmployee ? 'Update Employee' : 'Add Employee'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedEmployee && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
          <div className="relative bg-white rounded-xl shadow-xl p-8 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                <TrashIcon className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Delete Employee
              </h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete <span className="font-semibold">{selectedEmployee.name}</span>? This action cannot be undone.
              </p>
              <div className="flex justify-center space-x-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">
                  Delete Employee
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredEmployees.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <UsersIcon className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No employees found</h3>
          <p className="text-gray-600 mb-6">
            Try adjusting your search or filter to find what you're looking for.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedDepartment('all');
              setSelectedStatus('all');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default EmployeesPage;