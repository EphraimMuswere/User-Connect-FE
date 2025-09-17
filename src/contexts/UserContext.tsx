import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
    useCallback,
    ReactElement
} from 'react';
import { useAuth } from './AuthContext';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { API_CONFIG } from '@/constants';

// Define the shape of a single User object
interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    username: string;
    phone: string;
    department: string;
    lastLoginDate: string;
    passwordExpired: boolean;
    active: boolean;
}

interface JwtPayload {
    username: string;
    exp: number;
    iat: number;
}

interface UserContextType {
    currentUser: User | null;
    allUsers: User[];
    isLoading: boolean;
    error: Error | null;
    refetchUsers: () => Promise<void>;
}

// Create the context
const UserContext = createContext<UserContextType | undefined>(undefined);

// Define props for the provider component
interface UserProviderProps {
    children: ReactNode;
}

// Helper function to parse JWT
const parseJwt = (token: string): JwtPayload | null => {
    try {
        return JSON.parse(atob(token.split('.')[1])) as JwtPayload;
    } catch (error) {
        console.error('Failed to parse JWT:', error);
        return null;
    }
};

/**
 * The main provider component. Its primary job is to fetch the LIST of all users
 * and identify the currently logged-in user.
 */
export const UserProvider = ({ children }: UserProviderProps): ReactElement => {
    const { token, isAuthenticated } = useAuth();
    const [currentUser, setCurrentUser] = useState<User | null>(null);

    // React Query hook to fetch and cache the list of all users
    const {
        data: allUsers = [],
        isLoading,
        error,
        refetch: queryRefetch,
    } = useQuery<User[], Error>({
        queryKey: ['users'], // Unique key for caching this query
        queryFn: async () => {
            if (!token) throw new Error('Not authenticated');

            const response = await fetch(`${API_CONFIG.BASE_URL}/api/v1/users/all`, {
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
        enabled: isAuthenticated && !!token, // Only run the query when authenticated
        staleTime: 5 * 60 * 1000, // Data is considered fresh for 5 minutes
    });

    // A function to manually trigger a refetch of the user list
    const refetchUsers = useCallback(async () => {
        await queryRefetch();
    }, [queryRefetch]);

    // Effect to determine the currently logged-in user from the full list
    useEffect(() => {
        if (allUsers.length > 0 && token) {
            const payload = parseJwt(token);
            if (payload?.username) {
                const user = allUsers.find(u => u.username === payload.username);
                setCurrentUser(user || null);
            }
        }
    }, [allUsers, token]);

    // The value that will be provided to all consuming components
    const contextValue: UserContextType = {
        currentUser,
        allUsers,
        isLoading,
        error,
        refetchUsers,
    };

    return (
        <UserContext.Provider value={contextValue}>
            {children}
        </UserContext.Provider>
    );
};

/**
 * Custom hook for components that need to consume the LIST of all users
 * or the current user.
 */
export const useUser = (): UserContextType => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

/**
 * NEW: Custom hook for components that need to fetch a SINGLE user by their ID.
 * This is more efficient for detail pages.
 */
export const useGetUserById = (userId: string | undefined) => {
    const { token } = useAuth();
    const queryClient = useQueryClient();

    return useQuery<User, Error>({
        // The query key is dynamic, including the user's ID to ensure uniqueness.
        queryKey: ['user', userId],

        // The function to fetch a single user from the API.
        queryFn: async () => {
            if (!token) throw new Error('Not authenticated');
            if (!userId) throw new Error('User ID is required');

            const response = await fetch(`${API_CONFIG.BASE_URL}/api/v1/users/${userId}`, {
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

        // This query will only execute if a valid userId is provided.
        enabled: !!userId,

        // Optimization: If the user is already in the main 'users' cache,
        // use that data instantly while fetching in the background.
        initialData: () => {
            const allUsers = queryClient.getQueryData<User[]>(['users']);
            if (allUsers) {
                return allUsers.find(user => user.id === parseInt(userId || '0'));
            }
            return undefined;
        },
    });
};