import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

interface NavbarProps {
    title: string;
}

const Navbar: React.FC<NavbarProps> = ({ title }) => {
    const { logout } = useAuth();

    return (
        <header className="flex items-center justify-between h-16 px-6 bg-card border-b border-border shadow-nav">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                </div>
            </div>
            <div>
                <Button
                    variant="ghost"
                    className="px-4 py-1.5 text-sm font-medium text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={(e: React.MouseEvent) => {
                        e.preventDefault();
                        logout();
                    }}
                >
                    Logout
                </Button>
            </div>
        </header>
    );
};

export default Navbar;