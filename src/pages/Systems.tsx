import React from 'react';
import Layout from '../components/layout/Layout';
import SystemsHeader from "@/components/systems/SystemsHeader";
// --> 1. Import the SystemsTable component
import SystemsTable from "@/components/systems/SystemsTable";

const Systems: React.FC = () => {
    return (
        <Layout title="Systems">
            <div className="flex flex-col h-full">
                <SystemsHeader />
                <div className="flex-1 p-6">
                    {/* --> 2. Place the SystemsTable inside the main content area */}
                    <div className="bg-white rounded-md shadow-subtle overflow-hidden">
                        {/* The duplicate header was removed from here */}
                        <SystemsTable />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Systems;