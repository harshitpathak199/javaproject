import React, { useState } from 'react';
import { User, Drive } from '../types';
import { MOCK_DRIVES, MOCK_STUDENTS, MOCK_COMPANIES, MOCK_APPLICATIONS } from '../services/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from 'recharts';
import { LayoutDashboard, Users, Building, Database, Activity, PlayCircle } from 'lucide-react';

interface Props {
  user: User;
}

// Dummy Chart Data
const BRANCH_DATA = [
  { name: 'CS', placed: 45, total: 60 },
  { name: 'IT', placed: 30, total: 50 },
  { name: 'Mech', placed: 20, total: 55 },
  { name: 'Civil', placed: 15, total: 50 },
];

const COMPANY_DATA = [
  { name: 'TechCorp', value: 12 },
  { name: 'AutoMotive', value: 5 },
  { name: 'FinTech', value: 8 },
  { name: 'ConsultCo', value: 3 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const AdminDashboard: React.FC<Props> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'drives' | 'allocation'>('stats');
  const [isAllocating, setIsAllocating] = useState(false);

  const runAllocation = () => {
    setIsAllocating(true);
    // Simulate complex backend algorithm
    setTimeout(() => {
      setIsAllocating(false);
      alert('Allocation Algorithm completed successfully! 15 new students allocated.');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Portal: Training & Placement Cell</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-indigo-500">
          <div className="flex items-center justify-between">
             <div>
               <p className="text-sm text-gray-500 font-medium">Total Students</p>
               <h3 className="text-2xl font-bold text-gray-900">{MOCK_STUDENTS.length + 145}</h3>
             </div>
             <Users className="text-indigo-400" size={28} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <div className="flex items-center justify-between">
             <div>
               <p className="text-sm text-gray-500 font-medium">Registered Companies</p>
               <h3 className="text-2xl font-bold text-gray-900">{MOCK_COMPANIES.length + 24}</h3>
             </div>
             <Building className="text-green-400" size={28} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
             <div>
               <p className="text-sm text-gray-500 font-medium">Active Drives</p>
               <h3 className="text-2xl font-bold text-gray-900">{MOCK_DRIVES.length}</h3>
             </div>
             <Activity className="text-yellow-400" size={28} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
             <div>
               <p className="text-sm text-gray-500 font-medium">Placed Students</p>
               <h3 className="text-2xl font-bold text-gray-900">82%</h3>
             </div>
             <LayoutDashboard className="text-blue-400" size={28} />
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 bg-white rounded-lg shadow-md p-4 h-fit">
           <nav className="space-y-2">
            <button onClick={() => setActiveTab('stats')} className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'stats' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>
              <Activity size={18} /> Reports & Analytics
            </button>
            <button onClick={() => setActiveTab('drives')} className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'drives' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>
              <Database size={18} /> Manage Drives
            </button>
            <button onClick={() => setActiveTab('allocation')} className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'allocation' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>
              <PlayCircle size={18} /> Run Allocation
            </button>
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 space-y-6">
          
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Branch-wise Placement</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={BRANCH_DATA}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="placed" fill="#4F46E5" name="Placed" />
                      <Bar dataKey="total" fill="#E5E7EB" name="Total Students" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Company Selections</h3>
                <div className="h-64">
                   <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={COMPANY_DATA} cx="50%" cy="50%" labelLine={false} label outerRadius={80} fill="#8884d8" dataKey="value">
                        {COMPANY_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'drives' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-xl font-bold text-gray-900">Placement Drives</h2>
                 <button className="px-4 py-2 bg-indigo-600 text-white rounded text-sm font-medium">Create New Drive</button>
              </div>
              <div className="space-y-4">
                 {MOCK_DRIVES.map(drive => (
                   <div key={drive.id} className="border p-4 rounded-lg hover:bg-slate-50 transition">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-bold text-lg">{drive.name}</h4>
                          <p className="text-sm text-gray-500">Year: {drive.year} | {drive.startDate} to {drive.endDate}</p>
                        </div>
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">{drive.status}</span>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          )}

          {activeTab === 'allocation' && (
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
               <div className="max-w-xl mx-auto py-10">
                 <div className="mb-6">
                   <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                     <PlayCircle size={32} />
                   </div>
                   <h2 className="text-2xl font-bold text-gray-900">Run Allocation Algorithm</h2>
                   <p className="text-gray-600 mt-2">
                     This process will match eligible students to company seat limits based on CGPA, preferences, and branch constraints.
                   </p>
                 </div>

                 {isAllocating ? (
                   <div className="animate-pulse flex flex-col items-center">
                     <div className="h-2 w-full bg-gray-200 rounded mb-2">
                       <div className="h-2 bg-indigo-600 rounded w-2/3"></div>
                     </div>
                     <span className="text-sm font-medium text-indigo-600">Processing Allocations...</span>
                   </div>
                 ) : (
                   <button 
                    onClick={runAllocation}
                    className="px-8 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition font-bold"
                   >
                     Start Allocation
                   </button>
                 )}
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
