const express = require('express');
const pool = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Create drive
router.post('/drives', requireAuth('staff'), async (req, res) => {
  const {
    company_id,
    title,
    description,
    drive_type,
    Min_CGPA,
    Max_Backlogs,
    Allowed_Grad_Year,
    application_start,
    application_end,
    drive_date,
    location,
  } = req.body;

  if (!company_id || !title) {
    return res.status(400).json({ message: 'company_id and title are required' });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO drive
        (company_id, title, description, drive_type, Min_CGPA, Max_Backlogs,
         Allowed_Grad_Year, application_start, application_end, drive_date, location)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        company_id,
        title,
        description,
        drive_type,
        Min_CGPA,
        Max_Backlogs,
        Allowed_Grad_Year,
        application_start,
        application_end,
        drive_date,
        location,
      ]
    );
    res.status(201).json({ message: 'Drive created', driveId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all drives
router.get('/drives', requireAuth('staff'), async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT drive.*, company.name AS company_name
       FROM drive
       JOIN company ON drive.company_id = company.company_id
       ORDER BY drive.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Approve drive
router.patch('/drives/:driveId/approve', requireAuth('staff'), async (req, res) => {
  const { driveId } = req.params;
  try {
    await pool.query(`UPDATE drive SET is_approved = TRUE WHERE drive_id = ?`, [driveId]);
    res.json({ message: 'Drive approved' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get applications for a drive
router.get('/drives/:driveId/applications', requireAuth('staff'), async (req, res) => {
  const { driveId } = req.params;
  try {
    const [rows] = await pool.query(
      `SELECT application.application_id, application.status, student.student_id, student.first_name, student.last_name,
              student.email, student.rollno
       FROM application
       JOIN student ON application.student_id = student.student_id
       WHERE application.drive_id = ?`,
      [driveId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update application status
router.patch('/applications/:applicationId/status', requireAuth('staff'), async (req, res) => {
  const { applicationId } = req.params;
  const { status } = req.body;
  const allowedStatus = ['applied', 'shortlisted', 'rejected', 'offer', 'accepted', 'withdrawn'];
  if (!allowedStatus.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    await pool.query(`UPDATE application SET status = ? WHERE application_id = ?`, [
      status,
      applicationId,
    ]);
    res.json({ message: 'Status updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search students
router.get('/students', requireAuth('staff'), async (req, res) => {
  const { name, rollno, email, branch } = req.query;
  try {
    let query = `SELECT student_id, rollno, first_name, last_name, email, branch_code, cgpa, graduation_year, placement_status
                 FROM student WHERE 1=1`;
    const params = [];

    if (name) {
      query += ` AND (first_name LIKE ? OR last_name LIKE ?)`;
      const searchTerm = `%${name}%`;
      params.push(searchTerm, searchTerm);
    }
    if (rollno) {
      query += ` AND rollno LIKE ?`;
      params.push(`%${rollno}%`);
    }
    if (email) {
      query += ` AND email LIKE ?`;
      params.push(`%${email}%`);
    }
    if (branch) {
      query += ` AND branch_code = ?`;
      params.push(branch);
    }

    query += ` ORDER BY rollno ASC LIMIT 100`;

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// View student profile
router.get('/students/:studentId', requireAuth('staff'), async (req, res) => {
  const { studentId } = req.params;
  try {
    const [rows] = await pool.query(
      `SELECT student_id, rollno, first_name, last_name, email, phone, dob, branch_code,
              cgpa, marks_10th, marks_12th, graduation_year, resume_url, placement_status, is_verified
       FROM student
       WHERE student_id = ?`,
      [studentId]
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

module.exports = router;

