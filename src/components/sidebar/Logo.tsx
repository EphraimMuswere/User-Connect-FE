import React from 'react';
import { Link } from 'react-router-dom';
import { PanelLeft } from 'lucide-react';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';

const Logo: React.FC = () => {
    const { open } = useSidebar();

    return (
        <div className="flex items-center justify-between w-full">
            <Link
                to="/"
                className="flex items-center gap-3 py-2 transition-colors hover:opacity-80"
            >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground flex-shrink-0">
                    <span className="text-sm font-bold">UC</span>
                </div>
                {open && (
                    <span className="font-semibold text-foreground text-base whitespace-nowrap">
            User Connect
          </span>
                )}
            </Link>

            <SidebarTrigger className="ml-auto text-sidebar-foreground hover:text-foreground hover:bg-sidebar-hover rounded p-1.5 transition-colors">
                <PanelLeft size={18} />
            </SidebarTrigger>
        </div>
    );
};

export default Logo;