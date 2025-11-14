const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

// Indian first names
const firstNames = [
  'Aarav', 'Aditya', 'Akshay', 'Aman', 'Aniket', 'Arjun', 'Ayush', 'Dhruv', 'Gaurav', 'Harsh',
  'Ishaan', 'Karan', 'Krishna', 'Manish', 'Nikhil', 'Pranav', 'Rahul', 'Rohan', 'Sahil', 'Siddharth',
  'Vikram', 'Yash', 'Abhishek', 'Ankit', 'Deepak', 'Gopal', 'Himanshu', 'Jay', 'Kunal', 'Mohit',
  'Neeraj', 'Om', 'Piyush', 'Raj', 'Sagar', 'Tarun', 'Utkarsh', 'Varun', 'Yuvraj', 'Zain',
  'Priya', 'Ananya', 'Kavya', 'Meera', 'Neha', 'Pooja', 'Riya', 'Sneha', 'Tanvi', 'Urvi',
  'Aishwarya', 'Divya', 'Isha', 'Jyoti', 'Kriti', 'Manisha', 'Nisha', 'Pallavi', 'Radha', 'Shreya',
  'Swati', 'Tanya', 'Vidya', 'Yashika', 'Zara', 'Aditi', 'Bhavna', 'Chhavi', 'Disha', 'Ekta',
  'Fatima', 'Gayatri', 'Harshita', 'Indira', 'Juhi', 'Kavita', 'Lakshmi', 'Madhuri', 'Nandini', 'Ojasvi'
];

// Indian last names
const lastNames = [
  'Sharma', 'Patel', 'Kumar', 'Singh', 'Gupta', 'Verma', 'Yadav', 'Jain', 'Shah', 'Reddy',
  'Rao', 'Nair', 'Menon', 'Pillai', 'Iyer', 'Agarwal', 'Mehta', 'Malhotra', 'Chopra', 'Kapoor',
  'Bansal', 'Goyal', 'Arora', 'Saxena', 'Tiwari', 'Mishra', 'Pandey', 'Dubey', 'Srivastava', 'Trivedi',
  'Joshi', 'Bhatt', 'Desai', 'Patil', 'Kulkarni', 'Naik', 'Shetty', 'Gowda', 'Murthy', 'Raman'
];

// Branch codes and names
const branches = [
  { code: 'CSE', name: 'Computer Science & Engineering' },
  { code: 'ECE', name: 'Electronics & Communication Engineering' },
  { code: 'ME', name: 'Mechanical Engineering' },
  { code: 'EE', name: 'Electrical Engineering' },
  { code: 'CE', name: 'Civil Engineering' },
  { code: 'CHE', name: 'Chemical Engineering' },
  { code: 'MME', name: 'Metallurgical & Materials Engineering' }
];

// Companies
const companies = [
  { name: 'TechNova Solutions', industry: 'Software', website: 'https://technova.com', hq: 'Bengaluru', username: 'technova', password: 'company123' },
  { name: 'Infosys Technologies', industry: 'IT Services', website: 'https://infosys.com', hq: 'Bengaluru', username: 'infosys', password: 'company123' },
  { name: 'TCS Digital', industry: 'IT Services', website: 'https://tcs.com', hq: 'Mumbai', username: 'tcs', password: 'company123' },
  { name: 'Wipro Limited', industry: 'IT Services', website: 'https://wipro.com', hq: 'Bengaluru', username: 'wipro', password: 'company123' },
  { name: 'Microsoft India', industry: 'Software', website: 'https://microsoft.com', hq: 'Hyderabad', username: 'microsoft', password: 'company123' },
  { name: 'Google India', industry: 'Software', website: 'https://google.com', hq: 'Hyderabad', username: 'google', password: 'company123' },
  { name: 'Amazon India', industry: 'E-commerce', website: 'https://amazon.in', hq: 'Bengaluru', username: 'amazon', password: 'company123' },
  { name: 'Flipkart', industry: 'E-commerce', website: 'https://flipkart.com', hq: 'Bengaluru', username: 'flipkart', password: 'company123' },
  { name: 'Goldman Sachs', industry: 'Finance', website: 'https://goldmansachs.com', hq: 'Bengaluru', username: 'goldman', password: 'company123' },
  { name: 'JP Morgan', industry: 'Finance', website: 'https://jpmorgan.com', hq: 'Mumbai', username: 'jpmorgan', password: 'company123' },
  { name: 'Larsen & Toubro', industry: 'Engineering', website: 'https://lnt.com', hq: 'Mumbai', username: 'lnt', password: 'company123' },
  { name: 'Tata Consultancy', industry: 'IT Services', website: 'https://tcs.com', hq: 'Mumbai', username: 'tata', password: 'company123' },
  { name: 'Mahindra Group', industry: 'Automotive', website: 'https://mahindra.com', hq: 'Mumbai', username: 'mahindra', password: 'company123' },
  { name: 'Reliance Industries', industry: 'Energy', website: 'https://ril.com', hq: 'Mumbai', username: 'reliance', password: 'company123' },
  { name: 'HCL Technologies', industry: 'IT Services', website: 'https://hcl.com', hq: 'Noida', username: 'hcl', password: 'company123' }
];

// Staff users
const staffUsers = [
  { name: 'Dr. Rajesh Kumar', email: 'rajesh.kumar@iitjammu.ac.in', role: 'admin', username: 'admin1', password: 'admin123' },
  { name: 'Prof. Priya Sharma', email: 'priya.sharma@iitjammu.ac.in', role: 'coordinator', username: 'coordinator1', password: 'coord123' },
  { name: 'Mr. Amit Verma', email: 'amit.verma@iitjammu.ac.in', role: 'viewer', username: 'viewer1', password: 'viewer123' }
];

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateRollNo(year, branch, index) {
  const yearCode = year.toString().substring(2);
  const branchCode = branch.code;
  const num = String(index).padStart(3, '0');
  return `B${yearCode}${branchCode}${num}`;
}

function generatePhone() {
  return `9${getRandomInt(100000000, 999999999)}`;
}

function generateDOB() {
  const year = getRandomInt(1998, 2003);
  const month = getRandomInt(1, 12);
  const day = getRandomInt(1, 28);
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

async function run() {
  const config = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'iitjammu_placement_cell',
    multipleStatements: true,
  };

  const connection = await mysql.createConnection(config);
  try {
    console.log('Inserting branches...');
    for (const branch of branches) {
      await connection.query(
        `INSERT INTO branch (branch_code, branch_name)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE branch_name = VALUES(branch_name)`,
        [branch.code, branch.name]
      );
    }

    console.log('Inserting companies...');
    for (let i = 0; i < companies.length; i++) {
      await connection.query(
        `INSERT INTO company (company_id, name, industry, website, hq_location, username, password)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE name = VALUES(name)`,
        [i + 1, companies[i].name, companies[i].industry, companies[i].website, companies[i].hq, companies[i].username, companies[i].password]
      );
    }

    console.log('Inserting staff users...');
    for (let i = 0; i < staffUsers.length; i++) {
      await connection.query(
        `INSERT INTO staff (staff_id, name, email, role, username, password)
         VALUES (?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE name = VALUES(name)`,
        [i + 1, staffUsers[i].name, staffUsers[i].email, staffUsers[i].role, staffUsers[i].username, staffUsers[i].password]
      );
    }

    console.log('Inserting students...');
    const graduationYears = [2021, 2022, 2023, 2024];
    let studentId = 1;
    const usedRollNos = new Set();
    const usedEmails = new Set();

    for (const year of graduationYears) {
      for (const branch of branches) {
        const studentsPerBranch = Math.floor(150 / (graduationYears.length * branches.length)) + 
          (year === 2024 && branch.code === 'CSE' ? 2 : 0); // Distribute evenly
        
        for (let i = 0; i < studentsPerBranch && studentId <= 150; i++) {
          let rollno, email;
          do {
            rollno = generateRollNo(year, branch, i + 1);
          } while (usedRollNos.has(rollno));
          usedRollNos.add(rollno);

          const firstName = getRandomElement(firstNames);
          const lastName = getRandomElement(lastNames);
          const emailBase = `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${rollno.toLowerCase()}`;
          
          do {
            email = `${emailBase}@iitjammu.ac.in`;
          } while (usedEmails.has(email));
          usedEmails.add(email);

          const cgpa = (Math.random() * 3 + 7).toFixed(2); // 7.0 to 10.0
          const marks10th = (Math.random() * 20 + 80).toFixed(2); // 80 to 100
          const marks12th = (Math.random() * 20 + 80).toFixed(2); // 80 to 100
          const phone = generatePhone();
          const dob = generateDOB();
          const resumeUrl = `https://www.linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}-${rollno.toLowerCase()}`;
          const placementStatus = getRandomElement(['not_placed', 'placed', 'on_hold']);
          const isVerified = Math.random() > 0.1; // 90% verified

          await connection.query(
            `INSERT INTO student (rollno, first_name, last_name, email, phone, dob, branch_code, cgpa,
                                marks_10th, marks_12th, graduation_year, resume_url, placement_status, password, is_verified)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE first_name = VALUES(first_name)`,
            [
              rollno,
              firstName,
              lastName,
              email,
              phone,
              dob,
              branch.code,
              cgpa,
              marks10th,
              marks12th,
              year,
              resumeUrl,
              placementStatus,
              'student123',
              isVerified
            ]
          );

          studentId++;
        }
      }
    }

    console.log('Inserting sample drives...');
    // Create a few sample drives
    const driveData = [
      { company_id: 1, title: 'TechNova Graduate Drive 2024', description: 'Software Engineer position', drive_type: 'placement', min_cgpa: 7.0, max_backlogs: 1, grad_year: 2024, app_start: '2024-01-01', app_end: '2024-01-15', drive_date: '2024-02-01', location: 'IIT Jammu Campus', approved: true },
      { company_id: 2, title: 'Infosys Campus Recruitment', description: 'System Engineer role', drive_type: 'placement', min_cgpa: 7.5, max_backlogs: 0, grad_year: 2024, app_start: '2024-01-10', app_end: '2024-01-25', drive_date: '2024-02-10', location: 'IIT Jammu Campus', approved: true },
      { company_id: 5, title: 'Microsoft SDE Internship', description: 'Software Development Engineer Intern', drive_type: 'internship', min_cgpa: 8.0, max_backlogs: 0, grad_year: 2025, app_start: '2024-02-01', app_end: '2024-02-20', drive_date: '2024-03-15', location: 'IIT Jammu Campus', approved: true }
    ];

    for (let i = 0; i < driveData.length; i++) {
      const drive = driveData[i];
      await connection.query(
        `INSERT INTO drive (drive_id, company_id, title, description, drive_type, Min_CGPA, Max_Backlogs,
                            Allowed_Grad_Year, application_start, application_end, drive_date, location, is_approved)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE title = VALUES(title)`,
        [
          i + 1,
          drive.company_id,
          drive.title,
          drive.description,
          drive.drive_type,
          drive.min_cgpa,
          drive.max_backlogs,
          drive.grad_year,
          drive.app_start,
          drive.app_end,
          drive.drive_date,
          drive.location,
          drive.approved
        ]
      );
    }

    console.log('Seed data inserted successfully!');
    console.log(`- ${branches.length} branches`);
    console.log(`- ${companies.length} companies`);
    console.log(`- ${staffUsers.length} staff users`);
    console.log(`- 150 students`);
    console.log(`- ${driveData.length} sample drives`);
  } catch (err) {
    console.error('Seeding failed:', err);
    throw err;
  } finally {
    await connection.end();
  }
}

run()
  .then(() => {
    console.log('Seeding completed');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Seeding failed', err);
    process.exit(1);
  });
