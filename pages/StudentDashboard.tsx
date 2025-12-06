import React, { useState } from 'react';
import { Student, JobPost } from '../types';
import { getEligibleJobs, applyForJob, MOCK_APPLICATIONS } from '../services/mockData';
import { User, Briefcase, FileText, CheckCircle, Clock } from 'lucide-react';

interface Props {
  user: Student;
}

const StudentDashboard: React.FC<Props> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'jobs' | 'status'>('profile');
  const eligibleJobs = getEligibleJobs(user);
  const myApplications = MOCK_APPLICATIONS.filter(app => app.studentId === user.id);

  const handleApply = (jobId: string) => {
    applyForJob(user.id, jobId);
    alert('Application submitted successfully!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-white rounded-lg shadow-md p-4 h-fit">
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-2xl font-bold mb-2">
              {user.name.charAt(0)}
            </div>
            <h3 className="font-bold text-gray-900">{user.name}</h3>
            <p className="text-sm text-gray-500">{user.rollNo}</p>
          </div>
          <nav className="space-y-2">
            <button 
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'profile' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <User size={18} /> Profile
            </button>
            <button 
              onClick={() => setActiveTab('jobs')}
              className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'jobs' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Briefcase size={18} /> Eligible Jobs
            </button>
            <button 
              onClick={() => setActiveTab('status')}
              className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'status' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <FileText size={18} /> My Applications
            </button>
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-lg shadow-md p-6 min-h-[500px]">
          
          {activeTab === 'profile' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">My Profile</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Full Name</label>
                  <p className="mt-1 text-lg font-medium text-gray-900">{user.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Email</label>
                  <p className="mt-1 text-lg font-medium text-gray-900">{user.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Roll Number</label>
                  <p className="mt-1 text-lg font-medium text-gray-900">{user.rollNo}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Branch</label>
                  <p className="mt-1 text-lg font-medium text-gray-900">{user.branch}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">CGPA</label>
                  <p className="mt-1 text-lg font-medium text-gray-900">{user.cgpa}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Backlogs</label>
                  <p className="mt-1 text-lg font-medium text-gray-900">{user.backlogs}</p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-500">Skills</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {user.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Edit Profile</button>
              </div>
            </div>
          )}

          {activeTab === 'jobs' && (
            <div>
               <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Eligible Opportunities</h2>
               {eligibleJobs.length === 0 ? (
                 <p className="text-gray-500">No matching jobs found based on your eligibility criteria.</p>
               ) : (
                 <div className="space-y-4">
                    {eligibleJobs.map(job => (
                      <div key={job.id} className="border rounded-lg p-4 hover:shadow-md transition bg-slate-50">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold text-indigo-700">{job.title}</h3>
                            <p className="text-gray-900 font-medium">{job.companyName}</p>
                            <p className="text-sm text-gray-600 mt-1">{job.location} • CTC: {job.ctc}</p>
                          </div>
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Eligible</span>
                        </div>
                        <div className="mt-4 flex justify-between items-center">
                          <div className="text-xs text-gray-500">
                             Min CGPA: {job.minCgpa} | Deadline: {job.deadline}
                          </div>
                          <button 
                            onClick={() => handleApply(job.id)}
                            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700"
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                    ))}
                 </div>
               )}
            </div>
          )}

          {activeTab === 'status' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Application Status</h2>
              {myApplications.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-gray-500">You haven't applied to any companies yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {myApplications.map(app => (
                    <div key={app.id} className="border rounded-lg p-4 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-gray-900">Job ID: {app.jobId}</p>
                        <p className="text-sm text-gray-500">Applied on: {app.appliedDate}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold
                        ${app.status === 'SELECTED' ? 'bg-green-100 text-green-800' : 
                          app.status === 'REJECTED' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {app.status === 'SELECTED' ? <CheckCircle size={14}/> : <Clock size={14}/>}
                        {app.status}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
