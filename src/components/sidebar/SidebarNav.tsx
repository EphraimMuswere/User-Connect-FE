import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Settings, Zap } from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';

interface NavItemProps {
    to: string;
    icon: React.ReactNode;
    label: string;
    onClick?: (e: React.MouseEvent) => void;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label, onClick }) => {
    const { open } = useSidebar();

    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `flex items-center rounded-lg transition-all duration-200 py-2.5 text-sm font-medium mx-2
         ${open ? 'gap-3 px-3' : 'justify-center px-2'}  
         ${isActive
                    ? 'bg-sidebar-active text-primary'
                    : 'text-sidebar-text hover:bg-sidebar-hover hover:text-foreground'}`
            }
            onClick={onClick}
        >
            <div className="flex-shrink-0">{icon}</div>
            {open && <span className="whitespace-nowrap">{label}</span>}
        </NavLink>
    );
};

const SidebarNav: React.FC = () => {
    const { open } = useSidebar();

    return (
        <nav className="flex flex-col flex-1 gap-2 py-4">
            {/* Menu label - only show when sidebar is open */}
            <div className="mb-2 px-4 h-6 flex items-center">
                {open && (
                    <span className="text-xs font-semibold uppercase text-sidebar-foreground tracking-wider">
            Menu
          </span>
                )}
            </div>

            <NavItem to="/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <NavItem to="/" icon={<Users size={18} />} label="Users" />
            <NavItem to="/systems" icon={<Settings size={18} />} label="Systems" />
            <NavItem to="/" icon={<Zap size={18} />} label="Integrations" />

            <div className="flex-1" />
        </nav>
    );
};

export default SidebarNav;