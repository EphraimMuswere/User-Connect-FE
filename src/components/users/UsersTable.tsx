// src/components/users/UsersTable.tsx

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom'; // <-- 1. Import useNavigate
import { Eye, MoreHorizontal, Search } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import './UsersTable.css';

// Shadcn/UI or Radix UI Dropdown components are perfect for this
// If not installed, run: `npx shadcn-ui@latest add dropdown-menu`
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';


// User interface and Badge components remain the same...
interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  phone: string;
  department: string;
  lastLoginDate: string;
  passwordExpired: boolean;
  active: boolean;
}
const StatusBadge: React.FC<{ active: boolean }> = ({ active }) => (
    <span className={active ? 'badge badge-active' : 'badge badge-inactive'}>
      {active ? 'Active' : 'Inactive'}
    </span>
);
const PasswordStatusBadge: React.FC<{ expired: boolean }> = ({ expired }) => (
    <span className={expired ? 'badge badge-expired' : 'badge badge-valid'}>
      {expired ? 'Expired' : 'Valid'}
    </span>
);


// --- 2. Create a new component for the row actions ---
const UserActions: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    // Navigate to the user details page, passing the user's ID in the URL
    navigate(`/users/${user.id}`);
  };

  // Placeholder functions for dropdown actions
  const handleEditUser = () => console.log(`Editing user ${user.id}`);
  const handleSuspendAccount = () => console.log(`Suspending user ${user.id}`);
  const handleResetPassword = () => console.log(`Resetting password for user ${user.id}`);

  return (
      <div className="users-table-actions">
        <button className="users-table-action-btn" title="View Details" onClick={handleViewDetails}>
          <Eye size={16} />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="users-table-action-btn" title="More Actions">
              <MoreHorizontal size={16} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleEditUser}>Edit User</DropdownMenuItem>
            <DropdownMenuItem onClick={handleSuspendAccount}>Suspend Account</DropdownMenuItem>
            <DropdownMenuItem onClick={handleResetPassword}>Reset Password</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
  );
};


// --- 3. Main UsersTable Component (largely the same, just updated the actions column) ---
const UsersTable: React.FC = () => {
  const { allUsers, isLoading, error } = useUser();
  // Filtering logic and state remains the same...
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const departments = useMemo(() => {
    const depts = new Set(allUsers.map(user => user.department));
    return ['all', ...Array.from(depts)].filter(Boolean);
  }, [allUsers]);

  const filteredUsers = useMemo(() => {
    return allUsers.filter(user => {
      const matchesSearch =
          user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.username.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'active' && user.active) ||
          (statusFilter === 'inactive' && !user.active);
      const matchesDepartment =
          departmentFilter === 'all' ||
          user.department === departmentFilter;
      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [allUsers, searchTerm, statusFilter, departmentFilter]);

  if (isLoading) return <div className="users-table-loading">Loading users...</div>;
  if (error) return <div className="users-table-error">Error: {error.message}</div>;

  return (
      <div className="users-table-container">
        {/* Controls section remains the same */}
        <div className="users-table-controls">
          <div className="search-control">
            <Search size={16} className="search-icon" />
            <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                className="search-input"
            />
          </div>
          <div className="filter-controls">
            <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
                className="filter-select"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
            </select>
            <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="filter-select"
            >
              {departments.map(dept => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
              ))}
            </select>
          </div>
        </div>

        <div className="users-table-wrapper">
          <table className="users-table">
            <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Username</th>
              <th>Department</th>
              <th>Last Login</th>
              <th>Password Status</th>
              <th>Account Status</th>
              <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td className="name-cell">{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.email}</td>
                  <td>{user.username}</td>
                  <td>{user.department}</td>
                  <td>{formatDate(user.lastLoginDate)}</td>
                  <td><PasswordStatusBadge expired={user.passwordExpired} /></td>
                  <td><StatusBadge active={user.active} /></td>
                  <td>
                    {/* --- 4. Use the new UserActions component --- */}
                    <UserActions user={user} />
                  </td>
                </tr>
            ))}
            {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={10} className="users-table-empty-state">
                    No users found matching your criteria
                  </td>
                </tr>
            )}
            </tbody>
          </table>
        </div>
      </div>
  );
};

export default UsersTable;