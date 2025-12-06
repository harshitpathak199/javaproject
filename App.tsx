import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { User, Role } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (role: Role, userData: any) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Fixed: Replaced JSX.Element with React.ReactElement to resolve namespace error
  const ProtectedRoute = ({ children, allowedRole }: { children: React.ReactElement, allowedRole: Role }) => {
    if (!user) return <Navigate to="/" replace />;
    if (user.role !== allowedRole) return <Navigate to="/" replace />;
    return children;
  };

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900">
        <Navbar user={user} onLogout={handleLogout} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<div className="p-10 text-center">About Page Content</div>} />
            <Route path="/contact" element={<div className="p-10 text-center">Contact Page Content</div>} />
            
            {/* Auth Routes */}
            <Route path="/login/:roleType" element={<Login onLogin={handleLogin} />} />

            {/* Protected Routes */}
            <Route 
              path="/student/dashboard" 
              element={
                <ProtectedRoute allowedRole={Role.STUDENT}>
                  <StudentDashboard user={user as any} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/company/dashboard" 
              element={
                <ProtectedRoute allowedRole={Role.COMPANY}>
                  <CompanyDashboard user={user as any} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute allowedRole={Role.ADMIN}>
                  <AdminDashboard user={user as any} />
                </ProtectedRoute>
              } 
            />

            <Route path="*" element={<div className="text-center py-20 text-xl">404 - Page Not Found</div>} />
          </Routes>
        </main>
        
        <footer className="bg-slate-900 text-slate-400 py-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Campus Placement Portal. All rights reserved.</p>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;