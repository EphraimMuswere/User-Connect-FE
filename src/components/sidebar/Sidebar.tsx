import React from 'react';
import Logo from './Logo';
import SidebarNav from './SidebarNav';
import {
    Sidebar as ShadcnSidebar,
    SidebarContent,
    SidebarHeader,
} from '@/components/ui/sidebar';
import { useSidebar } from '@/components/ui/sidebar';

const Sidebar: React.FC = () => {
    const { open } = useSidebar();

    return (
        <ShadcnSidebar
            className={`transition-all duration-300 ${open ? "w-56" : "w-16"} bg-sidebar border-sidebar-border`}
            collapsible="icon"
        >
            <SidebarHeader className="p-4 border-b border-sidebar-border">
                <Logo />
            </SidebarHeader>
            <SidebarContent>
                <SidebarNav />
            </SidebarContent>
        </ShadcnSidebar>
    );
};

export default Sidebar;