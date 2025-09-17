
import React from 'react';
import Layout from '../components/layout/Layout';
import UserManagementHeader from '@/components/users/UsersHeader.tsx';
import UserManagementTable from '@/components/users/UsersTable.tsx';

const Index: React.FC = () => {
  return (
    <Layout title="UserManagement">
      <div className="flex flex-col h-full">
        <UserManagementHeader />
        <div className="flex-1 p-6">
          <div className="bg-white rounded-md shadow-subtle overflow-hidden">
            <UserManagementTable />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
