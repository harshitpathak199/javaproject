import { Role, Student, Company, JobPost, Application, Drive } from '../types';

// --- Mock Database ---

export const MOCK_STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Alice Johnson',
    email: 'student@test.com',
    role: Role.STUDENT,
    rollNo: 'CS101',
    branch: 'Computer Science',
    cgpa: 8.5,
    backlogs: 0,
    skills: ['Java', 'React', 'SQL'],
    isPlaced: false,
    resumeLink: '#'
  },
  {
    id: 's2',
    name: 'Bob Smith',
    email: 'bob@test.com',
    role: Role.STUDENT,
    rollNo: 'ME102',
    branch: 'Mechanical',
    cgpa: 7.2,
    backlogs: 1,
    skills: ['AutoCAD', 'SolidWorks'],
    isPlaced: false,
    resumeLink: '#'
  },
  {
    id: 's3',
    name: 'Charlie Davis',
    email: 'charlie@test.com',
    role: Role.STUDENT,
    rollNo: 'CS103',
    branch: 'Computer Science',
    cgpa: 9.1,
    backlogs: 0,
    skills: ['Python', 'Machine Learning'],
    isPlaced: true,
    resumeLink: '#'
  }
];

export const MOCK_COMPANIES: Company[] = [
  {
    id: 'c1',
    name: 'TechCorp',
    email: 'company@test.com',
    role: Role.COMPANY,
    domain: 'IT Services',
    location: 'Bangalore',
    description: 'Leading global IT services company.'
  },
  {
    id: 'c2',
    name: 'AutoMotive Ltd',
    email: 'auto@test.com',
    role: Role.COMPANY,
    domain: 'Manufacturing',
    location: 'Pune',
    description: 'Automobile manufacturing giant.'
  }
];

export const MOCK_JOBS: JobPost[] = [
  {
    id: 'j1',
    companyId: 'c1',
    companyName: 'TechCorp',
    title: 'Software Engineer',
    ctc: '12 LPA',
    location: 'Bangalore',
    minCgpa: 7.5,
    allowedBranches: ['Computer Science', 'Information Technology'],
    maxBacklogs: 0,
    seatLimit: 5,
    deadline: '2023-12-01'
  },
  {
    id: 'j2',
    companyId: 'c2',
    companyName: 'AutoMotive Ltd',
    title: 'Mechanical Design Engineer',
    ctc: '6 LPA',
    location: 'Pune',
    minCgpa: 6.5,
    allowedBranches: ['Mechanical'],
    maxBacklogs: 1,
    seatLimit: 3,
    deadline: '2023-11-20'
  }
];

export const MOCK_APPLICATIONS: Application[] = [
  {
    id: 'a1',
    studentId: 's3',
    jobId: 'j1',
    status: 'SELECTED',
    appliedDate: '2023-10-15'
  }
];

export const MOCK_DRIVES: Drive[] = [
  {
    id: 'd1',
    name: 'Winter 2023 Placement Drive',
    year: 2023,
    startDate: '2023-10-01',
    endDate: '2023-12-31',
    status: 'ACTIVE'
  }
];

// --- Service Simulation ---

export const getEligibleJobs = (student: Student): JobPost[] => {
  return MOCK_JOBS.filter(job => 
    job.minCgpa <= student.cgpa && 
    job.maxBacklogs >= student.backlogs &&
    job.allowedBranches.includes(student.branch)
  );
};

export const getCompanyJobs = (companyId: string): JobPost[] => {
  return MOCK_JOBS.filter(job => job.companyId === companyId);
};

export const applyForJob = (studentId: string, jobId: string) => {
  console.log(`Student ${studentId} applied for job ${jobId}`);
  // In a real app, this would perform an API call
};
