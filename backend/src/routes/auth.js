const express = require('express');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const router = express.Router();

const ROLE_TABLES = {
  student: {
    table: 'student',
    idField: 'student_id',
    identifierField: 'email',
    fields: 'student_id, first_name, last_name, email, password',
  },
  staff: {
    table: 'staff',
    idField: 'staff_id',
    identifierField: 'username',
    fields: 'staff_id, name, email, role, username, password',
  },
  company: {
    table: 'company',
    idField: 'company_id',
    identifierField: 'username',
    fields: 'company_id, name, industry, username, password',
    extraFields: ['company_id'],
  },
};

router.post('/login', async (req, res) => {
  const { role, identifier, password } = req.body;

  if (!role || !identifier || !password) {
    return res.status(400).json({ message: 'role, identifier, and password are required' });
  }

  const roleConfig = ROLE_TABLES[role];
  if (!roleConfig) {
    return res.status(400).json({ message: 'Invalid role' });
  }

  try {
    const selectFields = [roleConfig.fields, ...(roleConfig.extraFields || [])].join(', ');
    const [rows] = await pool.query(
      `SELECT ${selectFields} FROM ${roleConfig.table} WHERE ${roleConfig.identifierField} = ? LIMIT 1`,
      [identifier]
    );

    if (!rows.length) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const payload = {
      id: user[roleConfig.idField],
      role,
      name: user.first_name
        ? `${user.first_name} ${user.last_name || ''}`.trim()
        : user.name || user.username || 'User',
    };

    if (role === 'company') {
      payload.companyId = user.company_id;
    }
    if (role === 'staff') {
      payload.staffRole = user.role;
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET || 'supersecretkey', {
      expiresIn: '12h',
    });

    const sanitizedUser = { ...user };
    delete sanitizedUser.password;

    res.json({ token, role, user: sanitizedUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

