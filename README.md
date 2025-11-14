## IIT Jammu Placement Cell

Full-stack demo for IIT Jammu Placement Cell with Express + MySQL backend and React frontend.

### Tech Stack
- Backend: Express.js (port 5000), MySQL (local), JWT auth
- Frontend: React (CRA) on port 3000, React Router, plain CSS

### Prerequisites
- Node.js 18+
- MySQL 8 running locally with credentials: `root / Gaurav$1`

### Setup
1. **Backend**
   ```bash
   cd backend
   cp env.example .env   # optional, adjust if needed
   npm install
   node scripts/seed.js  # applies schema + inserts sample data
   npm run dev           # starts Express on http://localhost:5000
   ```
2. **Frontend**
   ```bash
   cd frontend
   cp env.example .env   # optional override
   npm install
   npm start             # runs React on http://localhost:3000
   ```

### Default Accounts
| Role    | Identifier                         | Password   |
|---------|------------------------------------|------------|
| Student | Email: `student@iitjammu.ac.in`    | student123 |
| Staff   | Username: `staffuser`              | staff123   |
| Company | Username: `technova`               | company123 |

### Feature Summary
- Single login page for all roles with JWT stored in `localStorage`.
- Student: view profile, browse approved drives, submit applications, view status history.
- Staff: create drives, list/approve drives, review applicants, update statuses.
- Company: view own drives and applicants.

### Notes
- Password validation intentionally uses plain-text comparisons per requirements.
- Update DB credentials or JWT secret via `.env` files.
- Additional drives/applications can be managed via staff dashboard or directly in the database.

