import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import { NotificationProvider } from './context/NotificationContext';
import { ThemeProvider } from './context/ThemeContext';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import Cars from './pages/Cars';
import CarDetails from './pages/CarDetails';
import Booking from './pages/Booking';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import UserBookings from './pages/UserBookings';
import UserNotifications from './pages/UserNotifications';
import UserSettings from './pages/UserSettings';
import AdminCars from './pages/AdminCars';
import AdminUsers from './pages/AdminUsers';
import AdminBookings from './pages/AdminBookings';
import AdminSettings from './pages/AdminSettings';
import AdminReports from './pages/AdminReports';
import UserProfile from './pages/UserProfile';
import UserPayments from './pages/UserPayments';
import UserSupport from './pages/UserSupport';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

const queryClient = new QueryClient();
import Navbar from "./components/Navbar";
import Contact from './pages/Contact';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BookingProvider>
            <NotificationProvider>
              <Router>
                {/* ✅ Navbar Always Visible */}
                <Navbar />

                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/cars" element={<Cars />} />
                    <Route path="/contact" element={<Contact/>} />
                    <Route path="/cars/:id" element={<CarDetails />} />
                    <Route path="/about" element={<About />} />
                    <Route
                      path="/booking/:carId"
                      element={
                        <ProtectedRoute>
                          <Booking />
                        </ProtectedRoute>
                      }
                    />
                  </Route>

                  <Route
                    element={
                      <ProtectedRoute>
                        <DashboardLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route path="/dashboard" element={<UserDashboard />} />
                    <Route path="/dashboard/profile" element={<UserProfile />} />
                    <Route path="/dashboard/bookings" element={<UserBookings />} />
                    <Route path="/dashboard/payments" element={<UserPayments />} />
                    <Route path="/dashboard/notifications" element={<UserNotifications />} />
                    <Route path="/dashboard/support" element={<UserSupport />} />
                    <Route path="/dashboard/settings" element={<UserSettings />} />

                    {/* Admin routes */}
                    <Route
                      path="/admin"
                      element={
                        <AdminRoute>
                          <AdminDashboard />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/admin/cars"
                      element={
                        <AdminRoute>
                          <AdminCars />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/admin/users"
                      element={
                        <AdminRoute>
                          <AdminUsers />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/admin/bookings"
                      element={
                        <AdminRoute>
                          <AdminBookings />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/admin/reports"
                      element={
                        <AdminRoute>
                          <AdminReports />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/admin/settings"
                      element={
                        <AdminRoute>
                          <AdminSettings />
                        </AdminRoute>
                      }
                    />
                  </Route>
                </Routes>
              </Router>
            </NotificationProvider>
          </BookingProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
