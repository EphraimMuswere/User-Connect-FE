import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, User, Mail, Building, Clock, Shield, UserCheck, Phone } from 'lucide-react';

// 1. Import the specific hook for fetching a single user
import { useGetUserById } from '@/contexts/UserContext';

const UserDetails: React.FC = () => {
    // Get the dynamic 'userId' from the URL (e.g., from /users/123)
    const { userId } = useParams<{ userId: string }>();
    const navigate = useNavigate();

    // 2. Consume the hook to get the state for this specific user
    // This single line handles fetching, caching, loading, and error states.
    const { data: user, isLoading, error } = useGetUserById(userId);

    // Helper to format the date string into a more readable format
    const formatDate = (dateString: string | null | undefined) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    // 3. Handle the LOADING state
    if (isLoading) {
        return (
            <Layout title="Loading User...">
                <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-muted-foreground">Loading user details...</p>
                    </div>
                </div>
            </Layout>
        );
    }

    // 4. Handle the ERROR state
    if (error) {
        return (
            <Layout title="Error">
                <div className="p-6 text-center">
                    <p className="text-destructive mb-4">
                        Failed to load user details: {error.message}
                    </p>
                    <Button onClick={() => navigate('/')}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Users List
                    </Button>
                </div>
            </Layout>
        );
    }

    // 5. Handle the USER NOT FOUND state
    if (!user) {
        return (
            <Layout title="User Not Found">
                <div className="p-6 text-center">
                    <p className="text-foreground mb-4">
                        Sorry, we couldn't find a user with ID "{userId}".
                    </p>
                    <Button onClick={() => navigate('/')}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Users List
                    </Button>
                </div>
            </Layout>
        );
    }

    // 6. RENDER the details now that we have a valid 'user' object
    return (
        <Layout title={`${user.firstName} ${user.lastName}`}>
            <div className="space-y-6 p-4 md:p-6">
                {/* Header Section */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <div>
                        <h2 className="text-2xl font-bold text-foreground">
                            {user.firstName} {user.lastName}
                        </h2>
                        <p className="text-sm text-muted-foreground">User ID: {user.id}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Basic Information Card (takes 2 columns on large screens) */}
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                User Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">First Name</label>
                                    <p className="text-foreground">{user.firstName}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Last Name</label>
                                    <p className="text-foreground">{user.lastName}</p>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Username</label>
                                <p className="text-foreground">{user.username}</p>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                                <p className="text-primary break-all">{user.email}</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Department</label>
                                    <p className="text-foreground">{user.department}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Phone</label>
                                    <p className="text-foreground">{user.phone || 'N/A'}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Account Status Card (takes 1 column) */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Shield className="h-5 w-5" />
                                Account Status
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-2">
                            <div>
                                <label className="text-sm font-medium text-muted-foreground mb-2 block">Account Status</label>
                                <Badge variant={user.active ? 'default' : 'destructive'}>
                                    <UserCheck className="h-3 w-3 mr-1" />
                                    {user.active ? 'Active' : 'Inactive'}
                                </Badge>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-muted-foreground mb-2 block">Password Status</label>
                                <Badge variant={user.passwordExpired ? 'destructive' : 'default'}>
                                    <Shield className="h-3 w-3 mr-1" />
                                    {user.passwordExpired ? 'Expired' : 'Valid'}
                                </Badge>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Last Login</label>
                                <p className="text-foreground">{formatDate(user.lastLoginDate)}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Layout>
    );
};

export default UserDetails;