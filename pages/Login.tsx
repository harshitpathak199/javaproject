import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Role } from '../types';
import { MOCK_STUDENTS, MOCK_COMPANIES } from '../services/mockData';

interface LoginProps {
  onLogin: (role: Role, userData: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const { roleType } = useParams<{ roleType: string }>();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const getRoleTitle = () => {
    if (roleType === 'student') return 'Student';
    if (roleType === 'company') return 'Company';
    if (roleType === 'admin') return 'Admin';
    return 'User';
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // --- Mock Authentication Logic ---
    
    if (roleType === 'student') {
      const student = MOCK_STUDENTS.find(s => s.email === email);
      // Allow any password for demo if email matches
      if (student && password === 'password') {
        onLogin(Role.STUDENT, student);
        navigate('/student/dashboard');
      } else {
        setError('Invalid student credentials. Try student@test.com / password');
      }
    } 
    else if (roleType === 'company') {
      const company = MOCK_COMPANIES.find(c => c.email === email);
      if (company && password === 'password') {
        onLogin(Role.COMPANY, company);
        navigate('/company/dashboard');
      } else {
        setError('Invalid company credentials. Try company@test.com / password');
      }
    } 
    else if (roleType === 'admin') {
      if (email === 'admin@test.com' && password === 'password') {
        onLogin(Role.ADMIN, { id: 'admin1', name: 'TPO Admin', email: 'admin@test.com', role: Role.ADMIN });
        navigate('/admin/dashboard');
      } else {
        setError('Invalid admin credentials. Try admin@test.com / password');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {getRoleTitle()} Login
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Please sign in to continue
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && <div className="text-red-500 text-sm text-center">{error}</div>}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign in
            </button>
          </div>
          <div className="text-center text-xs text-gray-400 mt-4">
            <p>Demo Credentials:</p>
            <p>Student: student@test.com / password</p>
            <p>Company: company@test.com / password</p>
            <p>Admin: admin@test.com / password</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
