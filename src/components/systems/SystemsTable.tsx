import React, { useState, useMemo } from 'react';


import { Eye, MoreHorizontal, Search } from 'lucide-react';
import { useSystems } from '@/contexts/SystemsContext';
import './SystemsTable.css';

const ActionButton: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
    <button className="systems-table-action-btn" title={label}>
      {icon}
    </button>
);

const SystemsTable: React.FC = () => {
  const { allSystems, isLoading, error } = useSystems();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSystems = useMemo(() => {
    return allSystems.filter(system => {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      return (
          system.name.toLowerCase().includes(lowerCaseSearchTerm) ||
          system.description.toLowerCase().includes(lowerCaseSearchTerm)
      );
    });
  }, [allSystems, searchTerm]);

  if (isLoading) {
    return <div className="systems-table-loading">Loading systems...</div>;
  }

  if (error) {
    return <div className="systems-table-error">Error: {error.message}</div>;
  }

  return (
      <div className="systems-table-container">
        <div className="systems-table-controls">
          <div className="search-control">
            <Search size={16} className="search-icon" />
            {/*<input*/}
            {/*    type="text"*/}
            {/*    placeholder="Search systems by name or description..."*/}
            {/*    value={searchTerm}*/}
            {/*    // --- THIS IS THE CORRECTED LINE ---*/}
            {/*    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}*/}
            {/*    className="search-input"*/}
            {/*/>*/}
          </div>
        </div>

        <div className="systems-table-wrapper">
          <table className="systems-table">
            <thead>
            <tr>
              <th>ID</th>
              <th>System Name</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {filteredSystems.map((system) => (
                <tr key={system.id}>
                  <td>{system.id}</td>
                  <td className="name-cell">{system.name}</td>
                  <td>{system.description}</td>
                  <td>{system.status}</td>
                  <td>
                    <div className="systems-table-actions">
                      <ActionButton icon={<Eye size={16} />} label="View Details" />
                      <ActionButton icon={<MoreHorizontal size={16} />} label="More Actions" />
                    </div>
                  </td>
                </tr>
            ))}
            {filteredSystems.length === 0 && (
                <tr>
                  <td colSpan={4} className="systems-table-empty-state">
                    No systems found matching your criteria
                  </td>
                </tr>
            )}
            </tbody>
          </table>
        </div>
      </div>
  );
};

export default SystemsTable;