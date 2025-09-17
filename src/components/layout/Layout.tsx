import React from 'react';
import Sidebar from '../sidebar/Sidebar';
import Navbar from './Navbar';
import { SidebarProvider } from '@/components/ui/sidebar';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  return (
      <SidebarProvider defaultOpen={true}>
        <div className="flex h-screen w-full bg-background">
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-hidden">
            <Navbar title={title} />
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-6">
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
  );
};

export default Layout;