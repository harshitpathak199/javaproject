# Campus Placement Allocation System

## Frontend Setup
1. `npm install` (to install React, Recharts, Lucide-React, React-Router-Dom)
2. `npm start`

## Backend & Database (Reference)

### Database Schema (MySQL)

```sql
CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    roll_no VARCHAR(20) UNIQUE,
    branch VARCHAR(50),
    cgpa DECIMAL(4,2),
    backlogs INT DEFAULT 0,
    resume_link VARCHAR(500),
    is_placed BOOLEAN DEFAULT FALSE
);

CREATE TABLE companies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    domain VARCHAR(100),
    location VARCHAR(100)
);

CREATE TABLE job_posts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    company_id INT,
    title VARCHAR(100),
    ctc VARCHAR(50),
    location VARCHAR(100),
    min_cgpa DECIMAL(4,2),
    max_backlogs INT,
    seat_limit INT,
    FOREIGN KEY (company_id) REFERENCES companies(id)
);

CREATE TABLE applications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    job_post_id INT,
    preference_rank INT,
    status ENUM('APPLIED', 'SHORTLISTED', 'SELECTED', 'REJECTED'),
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (job_post_id) REFERENCES job_posts(id)
);
```

### Allocation Algorithm Logic (Pseudocode)

**Goal:** Allocate students to jobs respecting eligibility, preferences, and seat limits.
**Complexity:** O(S * J * log S) where S=Students, J=Jobs.

```java
function runAllocation():
    1. Fetch all Jobs and all eligible Students (not placed yet).
    2. Sort Students by Merit (CGPA DESC, then minimal Backlogs).
    
    // Create a map to track filled seats per job
    Map<JobId, Count> filledSeats = new Map();
    
    // Iterate through students in order of merit (Merit-based first)
    for student in sortedStudents:
        if student.isPlaced: continue;

        // Get student's preferences (Application entries)
        List<Application> prefs = getPreferences(student.id);
        
        // Sort preferences by rank (1st choice, 2nd choice...)
        sort(prefs, by rank);

        for application in prefs:
            Job job = getJob(application.jobId);
            
            // Check Live Eligibility (Seats remaining?)
            if filledSeats.get(job.id) < job.seatLimit:
                // Allocate
                application.status = 'SELECTED';
                student.isPlaced = true;
                filledSeats.increment(job.id);
                break; // Move to next student
```
