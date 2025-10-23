import { useState } from 'react';
import { Header } from "../Header";
import { FiSearch, FiChevronDown } from 'react-icons/fi';
import { users } from '../../__mock__/users';

export function UsersContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('Name');
  const [dateFilter, setDateFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');
  const [activeSwitches, setActiveSwitches] = useState<Record<string, boolean>>({});

  // Filter options
  const filterOptions = ['Name', 'Email', 'Date Joined', 'Role'];
  const dateOptions = ['All', 'This Month', 'This Year', 'Last Year'];
  const roleOptions = ['All', 'Teacher', 'Student', 'Admin'];

  // Toggle switch handler
  const toggleSwitch = (userId: string) => {
    setActiveSwitches(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilters = dateFilter === 'All' && roleFilter === 'All';
    
    return matchesSearch && matchesFilters;
  });

  return (
    <div className="m-10">
      <Header title={'Manage users'} />
      
      {/* Search & Filters Row */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 mt-10">
        {/* Search Input */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search users by name, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex gap-2">
          <div className="relative">
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 focus:ring-2 focus:ring-blue-500"
            >
              {filterOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 focus:ring-2 focus:ring-blue-500"
            >
              {dateOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 focus:ring-2 focus:ring-blue-500"
            >
              {roleOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">ID</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">NAME</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">EMAIL ADDRESS</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">DATE JOINED</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">ROLE</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4 text-gray-900">{user.id}</td>
                <td className="py-4 px-4">
                  <div className="font-medium text-gray-900">{user.name}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-500">{user.email}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-500">{user.dateJoin}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm font-medium text-gray-900">{user.role}</div>
                </td>
                <td className="py-4 px-4">
                  {/* Toggle Switch */}
                  <button
                    onClick={() => toggleSwitch(user.id)}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#220282] focus:ring-offset-2 ${
                      activeSwitches[user.id]
                        ? 'bg-[#220282]'
                        : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-3 w-3 transform rounded-full bg-white shadow-sm transition-transform ${
                        activeSwitches[user.id]
                          ? 'translate-x-5'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* No results */}
      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No users found</p>
        </div>
      )}
    </div>
  );
}