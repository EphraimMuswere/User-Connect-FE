import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Systems from "./pages/Systems.tsx";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import { AuthProvider } from "./contexts/AuthContext";
import { UserProvider } from "./contexts/UserContext";
import { SystemProvider } from './contexts/SystemsContext';
import ProtectedRoute from "./components/auth/ProtectedRoute";
import UserDetails from "@/pages/UserDetails.tsx";

const queryClient = new QueryClient();

const App = () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <UserProvider>
                <SystemProvider>
              <Routes>
                {/* Public routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Protected routes - Wrap each route individually */}
                <Route
                    path="/"
                    element={
                      <ProtectedRoute>
                        <Index />
                      </ProtectedRoute>
                    }
                />
                <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    }
                />
                  {/*<Route path="/systems" element={<Systems />} />*/}
                <Route
                    path="/systems"
                    element={
                      <ProtectedRoute>
                        <Systems />
                      </ProtectedRoute>
                    }
                />


                  <Route
                      path="/users/:userId"
                      element={
                          <ProtectedRoute>
                              <UserDetails />
                          </ProtectedRoute>
                      }
                  />

                {/* Redirect unmatched paths */}
                <Route path="*" element={<NotFound />} />
              </Routes>
                </SystemProvider>
            </UserProvider>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
);

export default App;