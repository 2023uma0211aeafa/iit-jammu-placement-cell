const express = require('express');
const pool = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Company drives
router.get('/drives', requireAuth('company'), async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT drive_id, title, description, drive_type, is_approved,
              application_start, application_end, drive_date, location
       FROM drive
       WHERE company_id = ?
       ORDER BY created_at DESC`,
      [req.user.companyId || req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Applicants for a drive
router.get('/drives/:driveId/applicants', requireAuth('company'), async (req, res) => {
  const { driveId } = req.params;
  try {
    // ensure ownership
    const [driveRows] = await pool.query(
      `SELECT drive_id FROM drive WHERE drive_id = ? AND company_id = ?`,
      [driveId, req.user.companyId || req.user.id]
    );
    if (!driveRows.length) {
      return res.status(404).json({ message: 'Drive not found' });
    }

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

// View student profile (only for students who applied to company's drives)
router.get('/students/:studentId', requireAuth('company'), async (req, res) => {
  const { studentId } = req.params;
  try {
    // Verify student has applied to at least one of company's drives
    const [verifyRows] = await pool.query(
      `SELECT application.application_id
       FROM application
       JOIN drive ON application.drive_id = drive.drive_id
       WHERE application.student_id = ? AND drive.company_id = ?
       LIMIT 1`,
      [studentId, req.user.companyId || req.user.id]
    );
    if (!verifyRows.length) {
      return res.status(403).json({ message: 'Access denied: Student has not applied to your drives' });
    }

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

