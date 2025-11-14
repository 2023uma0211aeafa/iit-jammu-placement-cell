const express = require('express');
const pool = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Get own profile
router.get('/me', requireAuth('student'), async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT student_id, rollno, first_name, last_name, email, phone, dob, branch_code, cgpa,
              marks_10th, marks_12th, graduation_year, resume_url, placement_status, is_verified
       FROM student WHERE student_id = ?`,
      [req.user.id]
    );
    if (!rows.length) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update own profile
router.put('/me', requireAuth('student'), async (req, res) => {
  const { first_name, last_name, email, phone, dob, cgpa, marks_10th, marks_12th, graduation_year, resume_url } = req.body;
  
  try {
    await pool.query(
      `UPDATE student 
       SET first_name = COALESCE(?, first_name),
           last_name = COALESCE(?, last_name),
           email = COALESCE(?, email),
           phone = COALESCE(?, phone),
           dob = COALESCE(?, dob),
           cgpa = COALESCE(?, cgpa),
           marks_10th = COALESCE(?, marks_10th),
           marks_12th = COALESCE(?, marks_12th),
           graduation_year = COALESCE(?, graduation_year),
           resume_url = COALESCE(?, resume_url)
       WHERE student_id = ?`,
      [first_name, last_name, email, phone, dob, cgpa, marks_10th, marks_12th, graduation_year, resume_url, req.user.id]
    );
    res.json({ message: 'Profile updated' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email already exists' });
    }
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get approved drives (with company filter)
router.get('/drives', requireAuth('student'), async (req, res) => {
  const { company } = req.query;
  try {
    let query = `SELECT drive.drive_id, drive.title, drive.description, drive.drive_type, 
                        drive.Min_CGPA, drive.Max_Backlogs, drive.Allowed_Grad_Year,
                        drive.application_start, drive.application_end, drive.drive_date, 
                        drive.location, drive.company_id, company.name AS company_name
                 FROM drive
                 JOIN company ON drive.company_id = company.company_id
                 WHERE drive.is_approved = TRUE`;
    const params = [];

    if (company) {
      query += ` AND company.name LIKE ?`;
      params.push(`%${company}%`);
    }

    query += ` ORDER BY drive.application_start DESC`;

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Apply for a drive
router.post('/applications', requireAuth('student'), async (req, res) => {
  const { driveId } = req.body;
  if (!driveId) {
    return res.status(400).json({ message: 'driveId is required' });
  }

  try {
    await pool.query(
      `INSERT INTO application (student_id, drive_id) VALUES (?, ?)`,
      [req.user.id, driveId]
    );
    res.status(201).json({ message: 'Application submitted' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Already applied for this drive' });
    }
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get own applications
router.get('/applications', requireAuth('student'), async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT application.application_id, application.status, drive.title, drive.company_id,
              company.name AS company_name, application.applied_on
       FROM application
       JOIN drive ON application.drive_id = drive.drive_id
       JOIN company ON drive.company_id = company.company_id
       WHERE application.student_id = ?
       ORDER BY application.applied_on DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

