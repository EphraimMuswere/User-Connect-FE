import React from 'react';
import { Link } from 'react-router-dom';
// import { PanelLeft } from 'lucide-react';
import { Menu } from 'lucide-react';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';

const appLogoSrc = '/faviconc.png'; // Or '/logo.png'

const Logo: React.FC = () => {
    const { open } = useSidebar();

    return (
        <div className="flex items-center justify-between w-full">
            <Link
                to="/"
                className="flex items-center gap-3 py-2 transition-colors hover:opacity-80"
            >
                {/*
                  Keep the container div at w-8 h-8 to maintain its space in the layout.
                  Then, apply a scale transform to the image inside.
                */}
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <img
                        src={appLogoSrc}
                        alt="User Connect Logo"
                        // Maintain original w-8 h-8 for the image itself, then scale it visually
                        className="w-8 h-70 object-contain scale-125" // Adjust scale-XXX as needed (e.g., scale-150, scale-110)
                    />
                </div>
                {open && (
                    <span className="font-semibold text-foreground text-base whitespace-nowrap">
                        User Connect
                    </span>
                )}
            </Link>

            <SidebarTrigger className="ml-auto text-sidebar-foreground hover:text-foreground hover:bg-sidebar-hover rounded p-1.5 transition-colors">
                <Menu size={18} />
            </SidebarTrigger>
        </div>
    );
};

export default Logo;