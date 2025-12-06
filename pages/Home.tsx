import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, CheckCircle, BarChart3, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="bg-indigo-900 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Campus Placement <span className="text-indigo-400">Allocation System</span>
          </h1>
          <p className="mt-4 text-xl text-indigo-200 max-w-3xl mx-auto mb-10">
            Streamlining the connection between talent and opportunity. A centralized platform for students, companies, and placement officers to manage recruitment drives efficiently.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/login/student" className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-lg shadow-lg hover:bg-indigo-50 transition transform hover:-translate-y-1">
              Student Login
            </Link>
            <Link to="/login/company" className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition">
              Company Login
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why choose our platform?</h2>
            <p className="mt-4 text-lg text-gray-500">Built to ensure transparency, speed, and fairness in the placement process.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-slate-50 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <Briefcase size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Automated Allocation</h3>
              <p className="text-gray-600">
                Our smart algorithm matches students to companies based on eligibility criteria, preferences, and merit automatically.
              </p>
            </div>

            <div className="p-8 bg-slate-50 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Fair & Transparent</h3>
              <p className="text-gray-600">
                Real-time updates on application status. Clear feedback loops and standardized processes for every student.
              </p>
            </div>

            <div className="p-8 bg-slate-50 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <BarChart3 size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Real-time Reports</h3>
              <p className="text-gray-600">
                Placement officers get detailed analytics on placement trends, company performance, and student success rates.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Role Selection Call to Action */}
      <div className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-indigo-500">
                    <h3 className="text-lg font-bold mb-2">For Students</h3>
                    <p className="text-sm text-gray-600 mb-4">Build your profile, apply to dream companies, and track your status.</p>
                    <Link to="/login/student" className="text-indigo-600 font-medium inline-flex items-center hover:underline">Get Started <ArrowRight size={16} className="ml-1" /></Link>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-green-500">
                    <h3 className="text-lg font-bold mb-2">For Companies</h3>
                    <p className="text-sm text-gray-600 mb-4">Post jobs, manage criteria, and shortlist the best talent efficiently.</p>
                    <Link to="/login/company" className="text-green-600 font-medium inline-flex items-center hover:underline">Partner With Us <ArrowRight size={16} className="ml-1" /></Link>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-orange-500">
                    <h3 className="text-lg font-bold mb-2">For Admin (TPO)</h3>
                    <p className="text-sm text-gray-600 mb-4">Manage drives, run algorithms, and generate reports.</p>
                    <Link to="/login/admin" className="text-orange-600 font-medium inline-flex items-center hover:underline">Manage Portal <ArrowRight size={16} className="ml-1" /></Link>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
