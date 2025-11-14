import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function StaffDashboard() {
  const { token } = useAuth();
  const [drives, setDrives] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/staff/drives', { token })
      .then(setDrives)
      .catch((err) => setError(err.message));
  }, [token]);

  const handleApprove = async (driveId) => {
    try {
      await apiRequest(`/staff/drives/${driveId}/approve`, {
        method: 'PATCH',
        token,
      });
      setDrives(drives.map((d) => (d.drive_id === driveId ? { ...d, is_approved: true } : d)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <h2>Manage Drives</h2>
      {error && <p className="error">{error}</p>}
      <div className="list">
        {drives.map((drive) => (
          <div key={drive.drive_id} className="list-item">
            <div>
              <h3>{drive.title}</h3>
              <p>
                <strong>Company:</strong> {drive.company_name || 'N/A'}
              </p>
              <small>
                Type: {drive.drive_type || 'N/A'} | Status:{' '}
                {drive.is_approved ? (
                  <span className="badge" style={{ background: '#d9f99d' }}>
                    Approved
                  </span>
                ) : (
                  <span className="badge" style={{ background: '#fecaca' }}>
                    Pending
                  </span>
                )}
              </small>
            </div>
            <div className="actions">
              {!drive.is_approved && (
                <button onClick={() => handleApprove(drive.drive_id)}>Approve</button>
              )}
              <Link to={`/staff/drives/${drive.drive_id}/applicants`} className="btn-link">
                View Applicants
              </Link>
            </div>
          </div>
        ))}
        {!drives.length && <p>No drives yet.</p>}
      </div>
    </div>
  );
}

