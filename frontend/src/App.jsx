import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import AuthLayout from './components/AuthLayout';
import AppLayout from './components/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';
import StoreManagement from './pages/StoreManagement';
import StoreOwnerDashboard from './pages/StoreOwnerDashboard';
import RatingAnalytics from './pages/RatingAnalytics';
import StoreListing from './pages/StoreListing';
import Profile from './pages/Profile';

const theme = createTheme({
  palette: {
    primary: {
      main: '#764ba2',
      light: '#667eea15',
    },
    background: {
      default: '#f8f9fa',
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Inter", "system-ui", "sans-serif"',
    h4: {
      fontWeight: 800,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            {/* Auth Routes - Completely separate layout */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* Application Routes - With Sidebar and Navbar */}
            <Route element={<AppLayout />}>
              <Route path="/" element={<Navigate to="/stores" replace />} />
              
              <Route path="stores" element={
                <ProtectedRoute>
                  <StoreListing />
                </ProtectedRoute>
              } />
              <Route path="profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />

              {/* Admin Routes */}
              <Route path="admin" element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="admin/users" element={
                <ProtectedRoute roles={['ADMIN']}>
                  <UserManagement />
                </ProtectedRoute>
              } />
              <Route path="admin/stores" element={
                <ProtectedRoute roles={['ADMIN']}>
                  <StoreManagement />
                </ProtectedRoute>
              } />

              {/* Store Owner Routes */}
              <Route path="store-owner" element={
                <ProtectedRoute roles={['STORE_OWNER']}>
                  <StoreOwnerDashboard />
                </ProtectedRoute>
              } />
              <Route path="store-owner/ratings" element={
                <ProtectedRoute roles={['STORE_OWNER']}>
                  <RatingAnalytics />
                </ProtectedRoute>
              } />
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
