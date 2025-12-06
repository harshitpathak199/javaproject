import React, { useState } from 'react';
import { Company, JobPost } from '../types';
import { getCompanyJobs, MOCK_APPLICATIONS } from '../services/mockData';
import { Plus, Briefcase, Users, Building } from 'lucide-react';

interface Props {
  user: Company;
}

const CompanyDashboard: React.FC<Props> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'post-job' | 'candidates'>('overview');
  const [myJobs, setMyJobs] = useState<JobPost[]>(getCompanyJobs(user.id));

  // Form State
  const [jobForm, setJobForm] = useState({
    title: '',
    ctc: '',
    location: '',
    minCgpa: 6.0,
    seatLimit: 1,
    deadline: ''
  });

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    const newJob: JobPost = {
      id: `j${Date.now()}`,
      companyId: user.id,
      companyName: user.name,
      title: jobForm.title,
      ctc: jobForm.ctc,
      location: jobForm.location,
      minCgpa: Number(jobForm.minCgpa),
      allowedBranches: ['Computer Science', 'IT'], // simplified for demo
      maxBacklogs: 1,
      seatLimit: Number(jobForm.seatLimit),
      deadline: jobForm.deadline
    };
    setMyJobs([...myJobs, newJob]);
    alert('Job Posted Successfully');
    setActiveTab('overview');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-white rounded-lg shadow-md p-4 h-fit">
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl font-bold mb-2">
              <Building size={32} />
            </div>
            <h3 className="font-bold text-gray-900 text-center">{user.name}</h3>
            <p className="text-sm text-gray-500">{user.domain}</p>
          </div>
          <nav className="space-y-2">
            <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'overview' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>
              <Briefcase size={18} /> My Job Posts
            </button>
            <button onClick={() => setActiveTab('post-job')} className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'post-job' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>
              <Plus size={18} /> Create New Post
            </button>
            <button onClick={() => setActiveTab('candidates')} className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'candidates' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>
              <Users size={18} /> Candidates
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 bg-white rounded-lg shadow-md p-6 min-h-[500px]">
          
          {activeTab === 'overview' && (
             <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Active Job Listings</h2>
                {myJobs.length === 0 ? <p>No active jobs.</p> : (
                  <div className="grid gap-4">
                    {myJobs.map(job => (
                      <div key={job.id} className="border p-4 rounded-lg bg-gray-50">
                         <div className="flex justify-between">
                            <h3 className="font-bold text-lg">{job.title}</h3>
                            <span className="text-sm bg-gray-200 px-2 py-1 rounded text-gray-700">{job.location}</span>
                         </div>
                         <div className="mt-2 text-sm text-gray-600">
                           <p>CTC: {job.ctc} | Min CGPA: {job.minCgpa}</p>
                           <p>Deadline: {job.deadline} | Seats: {job.seatLimit}</p>
                         </div>
                      </div>
                    ))}
                  </div>
                )}
             </div>
          )}

          {activeTab === 'post-job' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Create New Job Post</h2>
              <form onSubmit={handleCreateJob} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Job Title</label>
                  <input required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
                    value={jobForm.title} onChange={e => setJobForm({...jobForm, title: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">CTC (e.g. 10 LPA)</label>
                  <input required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
                    value={jobForm.ctc} onChange={e => setJobForm({...jobForm, ctc: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <input required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
                    value={jobForm.location} onChange={e => setJobForm({...jobForm, location: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Min CGPA</label>
                  <input type="number" step="0.1" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
                    value={jobForm.minCgpa} onChange={e => setJobForm({...jobForm, minCgpa: parseFloat(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Seat Limit</label>
                  <input type="number" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
                    value={jobForm.seatLimit} onChange={e => setJobForm({...jobForm, seatLimit: parseFloat(e.target.value)})} />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-gray-700">Deadline</label>
                  <input type="date" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
                    value={jobForm.deadline} onChange={e => setJobForm({...jobForm, deadline: e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 font-bold">
                    Post Job
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'candidates' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Applicant Status</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {MOCK_APPLICATIONS.map(app => (
                      <tr key={app.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{app.studentId}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{app.jobId}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {app.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {MOCK_APPLICATIONS.length === 0 && (
                      <tr>
                        <td colSpan={3} className="px-6 py-4 text-center text-sm text-gray-500">No applications yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;
