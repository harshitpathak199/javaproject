import React from 'react';
import { Role, User } from '../types';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut, Menu, X, User as UserIcon } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const getDashboardLink = () => {
    switch (user?.role) {
      case Role.STUDENT: return '/student/dashboard';
      case Role.COMPANY: return '/company/dashboard';
      case Role.ADMIN: return '/admin/dashboard';
      default: return '/';
    }
  };

  return (
    <nav className="bg-indigo-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl hover:text-indigo-100 transition">
              <GraduationCap className="h-8 w-8" />
              <span>PlacementPortal</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
              <Link to="/about" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium">About</Link>
              <Link to="/contact" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium">Contact</Link>
              
              {user ? (
                <>
                   <Link to={getDashboardLink()} className="bg-indigo-800 hover:bg-indigo-900 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2">
                      <UserIcon size={16} />
                      Dashboard
                   </Link>
                   <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2">
                      <LogOut size={16} />
                      Logout
                   </button>
                </>
              ) : (
                <div className="ml-4 flex items-center gap-2">
                  <span className="text-indigo-200 text-xs uppercase tracking-wider font-semibold">Login as:</span>
                  <Link to="/login/student" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium border border-indigo-500">Student</Link>
                  <Link to="/login/company" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium border border-indigo-500">Company</Link>
                  <Link to="/login/admin" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium border border-indigo-500">Admin</Link>
                </div>
              )}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-indigo-800 inline-flex items-center justify-center p-2 rounded-md text-indigo-200 hover:text-white hover:bg-indigo-600 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-indigo-800">
            <Link to="/" onClick={() => setIsOpen(false)} className="text-white hover:bg-indigo-600 block px-3 py-2 rounded-md text-base font-medium">Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="text-white hover:bg-indigo-600 block px-3 py-2 rounded-md text-base font-medium">About</Link>
            
            {!user && (
              <>
                 <Link to="/login/student" onClick={() => setIsOpen(false)} className="text-indigo-200 block px-3 py-2 text-sm font-medium">Student Login</Link>
                 <Link to="/login/company" onClick={() => setIsOpen(false)} className="text-indigo-200 block px-3 py-2 text-sm font-medium">Company Login</Link>
                 <Link to="/login/admin" onClick={() => setIsOpen(false)} className="text-indigo-200 block px-3 py-2 text-sm font-medium">Admin Login</Link>
              </>
            )}

            {user && (
              <>
                <Link to={getDashboardLink()} onClick={() => setIsOpen(false)} className="text-white hover:bg-indigo-600 block px-3 py-2 rounded-md text-base font-medium">Dashboard</Link>
                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-white bg-red-500 w-full text-left px-3 py-2 rounded-md text-base font-medium">Logout</button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
