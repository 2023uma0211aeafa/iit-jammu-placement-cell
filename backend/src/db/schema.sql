CREATE DATABASE IF NOT EXISTS iitjammu_placement_cell;
USE iitjammu_placement_cell;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

--------------------------------------------------------
-- 1) BRANCH
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS branch (
  branch_code VARCHAR(20) PRIMARY KEY,
  branch_name VARCHAR(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- 2) STUDENT (Added CHECK constraints, uses resume_url)
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS student (
  student_id INT AUTO_INCREMENT PRIMARY KEY,
  rollno VARCHAR(50) NOT NULL UNIQUE,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100),
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(30),
  dob DATE,
  branch_code VARCHAR(20) NOT NULL,
  cgpa DECIMAL(4,2),
  marks_10th DECIMAL(5,2),
  marks_12th DECIMAL(5,2),
  graduation_year INT,
  resume_url VARCHAR(500),
  is_verified BOOLEAN DEFAULT FALSE,
  placement_status ENUM('not_placed','placed','on_hold') DEFAULT 'not_placed',
  password VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (branch_code) REFERENCES branch(branch_code) ON DELETE RESTRICT,
  CHECK (cgpa IS NULL OR (cgpa >= 0 AND cgpa <= 10)),
  CHECK (marks_10th IS NULL OR (marks_10th >= 0 AND marks_10th <= 100)),
  CHECK (marks_12th IS NULL OR (marks_12th >= 0 AND marks_12th <= 100))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- 3) COMPANY
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS company (
  company_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL UNIQUE,
  industry VARCHAR(120),
  website VARCHAR(255),
  hq_location VARCHAR(150),
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- 4) STAFF
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS staff (
  staff_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  role ENUM('admin','coordinator','viewer') DEFAULT 'coordinator',
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- 5) DRIVE (Added FK action and CHECK constraints)
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS drive (
  drive_id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  drive_type ENUM('internship','placement','pool','ppt'),
  Min_CGPA DECIMAL(4,2),
  Max_Backlogs INT,
  Allowed_Grad_Year INT,
  application_start DATE,
  application_end DATE,
  drive_date DATE,
  location VARCHAR(200),
  is_approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (company_id) REFERENCES company(company_id) ON DELETE CASCADE,
  CHECK (Min_CGPA IS NULL OR (Min_CGPA >= 0 AND Min_CGPA <= 10)),
  CHECK (Max_Backlogs IS NULL OR Max_Backlogs >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- 6) JOB_ELIGIBLE_BRANCH (Added FK actions)
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS job_eligible_branch (
  drive_id INT NOT NULL,
  branch_code VARCHAR(20) NOT NULL,
  PRIMARY KEY (drive_id, branch_code),
  FOREIGN KEY (drive_id) REFERENCES drive(drive_id) ON DELETE CASCADE,
  FOREIGN KEY (branch_code) REFERENCES branch(branch_code) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- 7) RESUME (Table removed as requested)
--------------------------------------------------------

--------------------------------------------------------
-- 8) APPLICATION (MODIFIED: resume_id removed)
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS application (
  application_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  drive_id INT NOT NULL,
  applied_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('applied','shortlisted','rejected','offer','accepted','withdrawn') DEFAULT 'applied',
  UNIQUE (student_id, drive_id),
  FOREIGN KEY (student_id) REFERENCES student(student_id) ON DELETE RESTRICT,
  FOREIGN KEY (drive_id) REFERENCES drive(drive_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- 9) ROUND (Added FK action)
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS round (
  round_id INT AUTO_INCREMENT PRIMARY KEY,
  drive_id INT NOT NULL,
  sequence INT NOT NULL,
  round_type ENUM('aptitude','coding','technical','hr','online_test','pi'),
  scheduled_on TIMESTAMP NULL,
  location VARCHAR(200),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (drive_id, sequence),
  FOREIGN KEY (drive_id) REFERENCES drive(drive_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- 10) ROUND_RESULT (Added FK actions)
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS round_result (
  result_id INT AUTO_INCREMENT PRIMARY KEY,
  round_id INT NOT NULL,
  application_id INT NOT NULL,
  score DECIMAL(6,2),
  status ENUM('pass','fail','hold','absent'),
  remarks TEXT,
  UNIQUE (round_id, application_id),
  FOREIGN KEY (round_id) REFERENCES round(round_id) ON DELETE CASCADE,
  FOREIGN KEY (application_id) REFERENCES application(application_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- 11) OFFER (Added FK action and CHECK constraint)
--------------------------------------------------------
CREATE TABLE IF NOT EXISTS offer (
  offer_id INT AUTO_INCREMENT PRIMARY KEY,
  application_id INT NOT NULL,
  offer_date DATE,
  package_ctc DECIMAL(12,2),
  role VARCHAR(255),
  location VARCHAR(150),
  offer_status ENUM('issued','accepted','rejected','withdrawn') DEFAULT 'issued',
  accepted_on DATE,
  UNIQUE (application_id),
  FOREIGN KEY (application_id) REFERENCES application(application_id) ON DELETE CASCADE,
  CHECK (package_ctc IS NULL OR package_ctc >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--------------------------------------------------------
-- Useful Indexes
--------------------------------------------------------
CREATE INDEX idx_application_drive_status ON application (drive_id, status);
CREATE INDEX idx_student_rollno ON student (rollno);
CREATE INDEX idx_drive_company ON drive (company_id);
CREATE UNIQUE INDEX idx_student_email ON student (email);
CREATE UNIQUE INDEX idx_staff_username ON staff (username);
CREATE UNIQUE INDEX idx_company_username ON company (username);

SET FOREIGN_KEY_CHECKS = 1;

