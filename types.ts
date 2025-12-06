export enum Role {
  STUDENT = 'STUDENT',
  COMPANY = 'COMPANY',
  ADMIN = 'ADMIN',
  GUEST = 'GUEST'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Student extends User {
  rollNo: string;
  branch: string;
  cgpa: number;
  backlogs: number;
  skills: string[];
  resumeLink?: string;
  isPlaced: boolean;
}

export interface Company extends User {
  domain: string;
  location: string;
  description: string;
}

export interface JobPost {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  ctc: string; // e.g. "12 LPA"
  location: string;
  minCgpa: number;
  allowedBranches: string[];
  maxBacklogs: number;
  seatLimit: number;
  deadline: string;
}

export interface Application {
  id: string;
  studentId: string;
  jobId: string;
  status: 'APPLIED' | 'SHORTLISTED' | 'REJECTED' | 'SELECTED';
  appliedDate: string;
}

export interface Drive {
  id: string;
  name: string;
  year: number;
  startDate: string;
  endDate: string;
  status: 'UPCOMING' | 'ACTIVE' | 'COMPLETED';
}

export interface ChartData {
  name: string;
  value: number;
}