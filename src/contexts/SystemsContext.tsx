import {
    createContext,
    useContext,
    ReactNode,
    useCallback,
    ReactElement
} from 'react';
import { useAuth } from './AuthContext';
import { useQuery } from '@tanstack/react-query';
import { API_CONFIG } from '@/constants';

// 1. Interface is correct for a System
interface System {
    id: number;
    name: string;
    description: string;
    status: string;
}

interface SystemsContextType {
    allSystems: System[];
    isLoading: boolean;
    error: Error | null;
    refetchSystems: () => Promise<void>; // CHANGED: Renamed for clarity
}

const SystemsContext = createContext<SystemsContextType | undefined>(undefined);

// 4. CHANGED: Renamed the props interface
interface SystemProviderProps {
    children: ReactNode;
}

// 5. CHANGED: Renamed the provider component
export const SystemProvider = ({ children }: SystemProviderProps): ReactElement => {
    const { token, isAuthenticated } = useAuth();

    const {
        data: allSystems = [],
        isLoading,
        error,
        refetch: queryRefetch,
    } = useQuery<System[], Error>({
        // 7. CRITICAL CHANGE: The query key must be unique
        queryKey: ['systems'],
        queryFn: async () => {
            if (!token) throw new Error('Not authenticated');

            // 8. CRITICAL CHANGE: The API endpoint must be correct
            const response = await fetch(`${API_CONFIG.BASE_URL}/api/v1/systems/all`, {
                method: 'GET',
                headers: {
                    ...API_CONFIG.HEADERS,
                    Authorization: `Bearer ${token}`,
                },
                credentials: 'include',
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
            }

            return response.json();
        },
        enabled: isAuthenticated && !!token,
        staleTime: 5 * 60 * 1000,
    });

    // 9. CHANGED: Renamed the refetch function for clarity
    const refetchSystems = useCallback(async () => {
        await queryRefetch();
    }, [queryRefetch]);

    const contextValue: SystemsContextType = {
        allSystems,
        isLoading,
        error,
        refetchSystems,
    };

    return (
        <SystemsContext.Provider value={contextValue}>
            {children}
        </SystemsContext.Provider>
    );
};

// 11. CHANGED: Renamed the custom hook and its error message
export const useSystems = (): SystemsContextType => {
    const context = useContext(SystemsContext);
    if (!context) {
        throw new Error('useSystems must be used within a SystemProvider');
    }
    return context;
};