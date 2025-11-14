import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function CompanyDashboard() {
  const { token } = useAuth();
  const [drives, setDrives] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/company/drives', { token })
      .then(setDrives)
      .catch((err) => setError(err.message));
  }, [token]);

  return (
    <div className="card">
      <h2>Company Drives</h2>
      {error && <p className="error">{error}</p>}
      <div className="list">
        {drives.map((drive) => (
          <div key={drive.drive_id} className="list-item">
            <div>
              <h3>{drive.title}</h3>
              <small>{drive.is_approved ? 'Approved' : 'Pending approval'}</small>
            </div>
            <Link to={`/company/drives/${drive.drive_id}/applicants`} className="btn-link">
              View Applicants
            </Link>
          </div>
        ))}
        {!drives.length && <p>No drives yet.</p>}
      </div>
    </div>
  );
}

