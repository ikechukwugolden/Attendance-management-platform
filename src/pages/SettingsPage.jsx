// src/pages/SettingsPage.jsx
import React, { useState } from 'react';
import {
  Cog6ToothIcon,
  UserIcon,
  BellIcon,
  ShieldCheckIcon,
  CalendarIcon,
  ClockIcon,
  LinkIcon,
  KeyIcon,
  DocumentTextIcon,
  CloudArrowUpIcon,
  TrashIcon,
  CheckIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState({
    companyName: 'TechCorp Inc.',
    timezone: 'UTC-05:00',
    dateFormat: 'MM/DD/YYYY',
    autoLogout: 30,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    twoFactorAuth: true,
    ipRestriction: false,
    syncInterval: 15,
    backupFrequency: 'daily',
    theme: 'light',
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const saveSettings = () => {
    console.log('Saving settings:', formData);
    // Add API call here
    alert('Settings saved successfully!');
  };

  const resetToDefault = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      setFormData({
        companyName: 'TechCorp Inc.',
        timezone: 'UTC-05:00',
        dateFormat: 'MM/DD/YYYY',
        autoLogout: 30,
        emailNotifications: true,
        smsNotifications: false,
        pushNotifications: true,
        twoFactorAuth: true,
        ipRestriction: false,
        syncInterval: 15,
        backupFrequency: 'daily',
        theme: 'light',
      });
    }
  };

  const tabs = [
    { id: 'general', name: 'General', icon: Cog6ToothIcon },
    { id: 'notifications', name: 'Notifications', icon: BellIcon },
    { id: 'security', name: 'Security', icon: ShieldCheckIcon },
    { id: 'integrations', name: 'Integrations', icon: LinkIcon },
    { id: 'backup', name: 'Backup', icon: CloudArrowUpIcon },
  ];

  const timezones = [
    'UTC-12:00', 'UTC-11:00', 'UTC-10:00', 'UTC-09:00',
    'UTC-08:00', 'UTC-07:00', 'UTC-06:00', 'UTC-05:00',
    'UTC-04:00', 'UTC-03:00', 'UTC-02:00', 'UTC-01:00',
    'UTC±00:00', 'UTC+01:00', 'UTC+02:00', 'UTC+03:00',
    'UTC+04:00', 'UTC+05:00', 'UTC+06:00', 'UTC+07:00',
    'UTC+08:00', 'UTC+09:00', 'UTC+10:00', 'UTC+11:00',
    'UTC+12:00'
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600">Configure your attendance management system</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={resetToDefault}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Reset to Default
            </button>
            <button
              onClick={saveSettings}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center"
            >
              <CheckIcon className="h-5 w-5 mr-2" />
              Save Changes
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="lg:grid lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-3 border-r border-gray-200">
            <nav className="p-6">
              <div className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className={`h-5 w-5 mr-3 ${
                        activeTab === tab.id ? 'text-blue-700' : 'text-gray-400'
                      }`} />
                      {tab.name}
                    </button>
                  );
                })}
              </div>

              {/* Account Section */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Account
                </h3>
                <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                  <UserIcon className="h-5 w-5 mr-3 text-gray-400" />
                  Profile Settings
                </button>
                <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                  <KeyIcon className="h-5 w-5 mr-3 text-gray-400" />
                  Change Password
                </button>
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            <div className="p-8">
              {/* General Settings */}
              {activeTab === 'general' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">General Settings</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Timezone
                        </label>
                        <select
                          name="timezone"
                          value={formData.timezone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          {timezones.map(tz => (
                            <option key={tz} value={tz}>{tz}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date Format
                        </label>
                        <select
                          name="dateFormat"
                          value={formData.dateFormat}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Auto Logout (minutes)
                        </label>
                        <input
                          type="number"
                          name="autoLogout"
                          value={formData.autoLogout}
                          onChange={handleInputChange}
                          min="5"
                          max="120"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-4">
                        Theme
                      </label>
                      <div className="flex space-x-4">
                        {['light', 'dark', 'auto'].map((theme) => (
                          <button
                            key={theme}
                            onClick={() => setFormData(prev => ({ ...prev, theme }))}
                            className={`flex items-center px-4 py-2 border rounded-lg capitalize ${
                              formData.theme === theme
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {theme === 'light' && '☀️ Light'}
                            {theme === 'dark' && '🌙 Dark'}
                            {theme === 'auto' && '🔄 Auto'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Work Hours */}
                  <div className="border-t border-gray-200 pt-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Work Hours Configuration</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Standard Work Hours
                        </label>
                        <div className="flex space-x-4">
                          <div className="flex-1">
                            <input
                              type="time"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                              defaultValue="09:00"
                            />
                            <p className="text-xs text-gray-500 mt-1">Start Time</p>
                          </div>
                          <div className="flex-1">
                            <input
                              type="time"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                              defaultValue="17:00"
                            />
                            <p className="text-xs text-gray-500 mt-1">End Time</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Break Duration (minutes)
                        </label>
                        <input
                          type="number"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                          defaultValue="60"
                          min="0"
                          max="180"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6">Notification Settings</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <BellIcon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                          <h3 className="text-sm font-medium text-gray-900">Email Notifications</h3>
                          <p className="text-sm text-gray-500">Receive notifications via email</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="emailNotifications"
                          checked={formData.emailNotifications}
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <DocumentTextIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                          <h3 className="text-sm font-medium text-gray-900">SMS Notifications</h3>
                          <p className="text-sm text-gray-500">Receive notifications via SMS</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="smsNotifications"
                          checked={formData.smsNotifications}
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <ClockIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                          <h3 className="text-sm font-medium text-gray-900">Push Notifications</h3>
                          <p className="text-sm text-gray-500">Receive push notifications</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="pushNotifications"
                          checked={formData.pushNotifications}
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    {/* Notification Preferences */}
                    <div className="mt-8">
                      <h3 className="text-sm font-semibold text-gray-900 mb-4">Notification Preferences</h3>
                      <div className="space-y-4">
                        {[
                          { id: 'late_arrival', label: 'Late Arrival Alerts', desc: 'Get notified when employees arrive late' },
                          { id: 'absent', label: 'Absence Alerts', desc: 'Get notified when employees are absent' },
                          { id: 'overtime', label: 'Overtime Alerts', desc: 'Get notified about overtime hours' },
                          { id: 'system', label: 'System Updates', desc: 'Receive system update notifications' },
                        ].map((pref) => (
                          <div key={pref.id} className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900">{pref.label}</p>
                              <p className="text-sm text-gray-500">{pref.desc}</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Security */}
              {activeTab === 'security' && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6">Security Settings</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className="p-2 bg-red-100 rounded-lg">
                          <ShieldCheckIcon className="h-6 w-6 text-red-600" />
                        </div>
                        <div className="ml-4">
                          <h3 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h3>
                          <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="twoFactorAuth"
                          checked={formData.twoFactorAuth}
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className="p-2 bg-yellow-100 rounded-lg">
                          <KeyIcon className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div className="ml-4">
                          <h3 className="text-sm font-medium text-gray-900">IP Restriction</h3>
                          <p className="text-sm text-gray-500">Allow access only from specific IP addresses</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="ipRestriction"
                          checked={formData.ipRestriction}
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    {/* Password Policy */}
                    <div className="mt-8 p-6 border border-gray-200 rounded-lg">
                      <h3 className="text-sm font-semibold text-gray-900 mb-4">Password Policy</h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <CheckIcon className="h-5 w-5 text-green-500 mr-2" />
                          <span className="text-sm text-gray-700">Minimum 8 characters</span>
                        </div>
                        <div className="flex items-center">
                          <CheckIcon className="h-5 w-5 text-green-500 mr-2" />
                          <span className="text-sm text-gray-700">At least one uppercase letter</span>
                        </div>
                        <div className="flex items-center">
                          <CheckIcon className="h-5 w-5 text-green-500 mr-2" />
                          <span className="text-sm text-gray-700">At least one number</span>
                        </div>
                        <div className="flex items-center">
                          <CheckIcon className="h-5 w-5 text-green-500 mr-2" />
                          <span className="text-sm text-gray-700">At least one special character</span>
                        </div>
                      </div>
                    </div>

                    {/* Session Management */}
                    <div className="mt-6">
                      <h3 className="text-sm font-semibold text-gray-900 mb-4">Active Sessions</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Chrome on Windows</p>
                            <p className="text-xs text-gray-500">Last active: 2 hours ago</p>
                          </div>
                          <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                            Revoke
                          </button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Safari on iPhone</p>
                            <p className="text-xs text-gray-500">Last active: 1 day ago</p>
                          </div>
                          <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                            Revoke
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Integrations */}
              {activeTab === 'integrations' && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6">Integrations</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      {
                        name: 'Slack',
                        description: 'Send attendance notifications to Slack channels',
                        icon: '💬',
                        connected: true,
                      },
                      {
                        name: 'Google Calendar',
                        description: 'Sync attendance with Google Calendar',
                        icon: '📅',
                        connected: true,
                      },
                      {
                        name: 'Microsoft Teams',
                        description: 'Integrate with Microsoft Teams',
                        icon: '💼',
                        connected: false,
                      },
                      {
                        name: 'Zoom',
                        description: 'Track meeting attendance from Zoom',
                        icon: '🎥',
                        connected: false,
                      },
                      {
                        name: 'HR Software',
                        description: 'Connect with HR management systems',
                        icon: '👥',
                        connected: true,
                      },
                      {
                        name: 'Payroll System',
                        description: 'Export attendance data for payroll',
                        icon: '💰',
                        connected: false,
                      },
                    ].map((integration) => (
                      <div key={integration.name} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center">
                            <span className="text-2xl mr-3">{integration.icon}</span>
                            <div>
                              <h3 className="text-sm font-semibold text-gray-900">{integration.name}</h3>
                              <p className="text-sm text-gray-500">{integration.description}</p>
                            </div>
                          </div>
                          <div>
                            {integration.connected ? (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Connected
                              </span>
                            ) : (
                              <button className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-700">
                                Connect
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                    <div className="flex items-start">
                      <LinkIcon className="h-6 w-6 text-blue-600 mr-3 mt-1" />
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">API Access</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Use our REST API to integrate with your custom applications.
                        </p>
                        <button className="mt-3 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
                          Generate API Key
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Backup */}
              {activeTab === 'backup' && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6">Backup & Data Management</h2>
                  
                  <div className="space-y-8">
                    {/* Backup Settings */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-4">Backup Settings</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Backup Frequency
                          </label>
                          <select
                            name="backupFrequency"
                            value={formData.backupFrequency}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="hourly">Hourly</option>
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Data Retention (days)
                          </label>
                          <input
                            type="number"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                            defaultValue="90"
                            min="7"
                            max="365"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Manual Backup */}
                    <div className="p-6 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900">Manual Backup</h3>
                          <p className="text-sm text-gray-500 mt-1">
                            Create a backup of all attendance data
                          </p>
                        </div>
                        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 flex items-center">
                          <CloudArrowUpIcon className="h-5 w-5 mr-2" />
                          Create Backup
                        </button>
                      </div>
                      <div className="mt-4 text-sm text-gray-500">
                        Last backup: January 15, 2024, 2:30 PM
                      </div>
                    </div>

                    {/* Backup History */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Backups</h3>
                      <div className="overflow-hidden border border-gray-200 rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Date & Time
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Size
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Type
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {[
                              { date: '2024-01-15 14:30', size: '2.4 MB', type: 'Full', status: 'Completed' },
                              { date: '2024-01-14 14:30', size: '1.2 MB', type: 'Incremental', status: 'Completed' },
                              { date: '2024-01-13 14:30', size: '2.5 MB', type: 'Full', status: 'Failed' },
                              { date: '2024-01-12 14:30', size: '1.1 MB', type: 'Incremental', status: 'Completed' },
                            ].map((backup, index) => (
                              <tr key={index} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                  {backup.date}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {backup.size}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {backup.type}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    backup.status === 'Completed'
                                      ? 'bg-green-100 text-green-800'
                                      : 'bg-red-100 text-red-800'
                                  }`}>
                                    {backup.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                  <button className="text-blue-600 hover:text-blue-900 mr-3">
                                    Download
                                  </button>
                                  <button className="text-red-600 hover:text-red-900">
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Data Management */}
                    <div className="p-6 border border-red-200 bg-red-50 rounded-lg">
                      <div className="flex items-start">
                        <TrashIcon className="h-6 w-6 text-red-600 mr-3 mt-1" />
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-gray-900">Danger Zone</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Once you delete data, there is no going back. Please be certain.
                          </p>
                          <div className="mt-4 flex space-x-3">
                            <button className="px-4 py-2 border border-red-600 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50">
                              Delete All Data
                            </button>
                            <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
                              Export All Data
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;