import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useUser } from './contexts/UserContext';

// Pages
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Sites } from './pages/Sites';
import { CreateSite } from './pages/CreateSite';
import { Favorites } from './pages/Favorites';
import { Billing } from './pages/Billing';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useUser();
  
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }
  
  return children;
};

function App() {
  const { isAuthenticated } = useUser();

  return (
    <div className="App">
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/auth" 
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Auth />
          } 
        />
        
        {/* Protected Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/sites" 
          element={
            <ProtectedRoute>
              <Sites />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/sites/create" 
          element={
            <ProtectedRoute>
              <CreateSite />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/favorites" 
          element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/billing" 
          element={
            <ProtectedRoute>
              <Billing />
            </ProtectedRoute>
          } 
        />
        
        {/* Redirects */}
        <Route 
          path="/" 
          element={
            <Navigate to={isAuthenticated ? "/dashboard" : "/auth"} replace />
          } 
        />
        
        <Route 
          path="*" 
          element={
            <Navigate to={isAuthenticated ? "/dashboard" : "/auth"} replace />
          } 
        />
      </Routes>
    </div>
  );
}

export default App;