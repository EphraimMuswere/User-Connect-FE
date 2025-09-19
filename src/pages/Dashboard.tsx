import React from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Activity, Shield, Zap, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils'; // Assuming you have a cn utility for conditional classnames

// Sample Data for Recent Activity
const recentActivities = [
    {
        id: 1,
        description: "New user registered",
        detail: "john.doe@example.com",
        time: "2 min ago",
    },
    {
        id: 2,
        description: "Password reset requested",
        detail: "sarah.wilson@example.com",
        time: "5 min ago",
    },
    {
        id: 3,
        description: "User role updated",
        detail: "mike.johnson@example.com",
        time: "10 min ago",
    },
    {
        id: 4,
        description: "Admin logged in",
        detail: "admin@example.com",
        time: "15 min ago",
    },
];

// Sample Data for System Status
const systemStatuses = [
    {
        id: 1,
        service: "Authentication Service",
        status: "Operational",
        colorClass: "text-green-500", // Tailwind green for success
        icon: CheckCircle,
    },
    {
        id: 2,
        service: "TaRMS",
        status: "Operational",
        colorClass: "text-green-500",
        icon: CheckCircle,
    },
    {
        id: 3,
        service: "Single Window",
        status: "Degraded",
        colorClass: "text-orange-500", // Tailwind orange for warning
        icon: AlertCircle,
    },
    {
        id: 4,
        service: "Backup System",
        status: "Operational",
        colorClass: "text-green-500",
        icon: CheckCircle,
    },
    {
        id: 5,
        service: "ASYCUDA Service",
        status: "Offline",
        colorClass: "text-red-500", // Tailwind red for error
        icon: XCircle,
    },
];

const Dashboard: React.FC = () => {
    return (
        <Layout title="Dashboard">
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-semibold text-foreground">Dashboard Overview</h2>
                    <p className="text-muted-foreground">Welcome to your User Management system</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Card 1: Total Users - Blue */}
                    <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-700">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-blue-800 dark:text-blue-200">Total Users</CardTitle>
                            <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">2,847</div>
                            <p className="text-xs text-blue-700 dark:text-blue-300">+12% from last month</p>
                        </CardContent>
                    </Card>

                    {/* Card 2: Active Sessions - Green */}
                    <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-700">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-green-800 dark:text-green-200">Active Sessions</CardTitle>
                            <Activity className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-900 dark:text-green-100">1,234</div>
                            <p className="text-xs text-green-700 dark:text-green-300">+5% from last hour</p>
                        </CardContent>
                    </Card>

                    {/* Card 3: Security Alerts - Red/Orange */}
                    <Card className="bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-700">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-red-800 dark:text-red-200">Security Alerts</CardTitle>
                            <Shield className="h-4 w-4 text-red-600 dark:text-red-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-900 dark:text-red-100">23</div>
                            <p className="text-xs text-red-700 dark:text-red-300">-2% from yesterday</p>
                        </CardContent>
                    </Card>

                    {/* Card 4: Integrations - Purple */}
                    <Card className="bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-700">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-purple-800 dark:text-purple-200">Integrations</CardTitle>
                            <Zap className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">12</div>
                            <p className="text-xs text-purple-700 dark:text-purple-300">Active connections</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Activity Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {recentActivities.map((activity) => (
                                    <div key={activity.id} className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">{activity.description}</p>
                                            <p className="text-sm text-muted-foreground">{activity.detail}</p>
                                        </div>
                                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* System Status Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle>System Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {systemStatuses.map((statusItem) => {
                                    const IconComponent = statusItem.icon; // Get the Lucide icon component
                                    return (
                                        <div key={statusItem.id} className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <IconComponent className={cn("h-4 w-4", statusItem.colorClass)} />
                                                <span>{statusItem.service}</span>
                                            </div>
                                            <span className={statusItem.colorClass}>{statusItem.status}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;