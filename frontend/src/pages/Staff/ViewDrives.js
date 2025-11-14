import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function StaffViewDrives() {
  const { token } = useAuth();
  const [drives, setDrives] = useState([]);
  const [message, setMessage] = useState('');

  const fetchDrives = () =>
    apiRequest('/staff/drives', { token })
      .then(setDrives)
      .catch((err) => setMessage(err.message));

  useEffect(() => {
    fetchDrives();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const approveDrive = async (driveId) => {
    setMessage('');
    try {
      await apiRequest(`/staff/drives/${driveId}/approve`, { method: 'PATCH', token });
      setMessage('Drive approved');
      fetchDrives();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>All Drives</h2>
        <button onClick={() => window.history.back()} className="secondary">
          Back
        </button>
      </div>
      {message && <p className="info">{message}</p>}
      <div className="list">
        {drives.map((drive) => (
          <div key={drive.drive_id} className="list-item">
            <div>
              <h3>{drive.title}</h3>
              <p>{drive.company_name}</p>
              <small>Status: {drive.is_approved ? 'Approved' : 'Pending'}</small>
            </div>
            <div className="actions">
              {!drive.is_approved && (
                <button onClick={() => approveDrive(drive.drive_id)}>Approve</button>
              )}
              <Link to={`/staff/drives/${drive.drive_id}/applicants`} className="btn-link">
                View Applicants
              </Link>
            </div>
          </div>
        ))}
        {!drives.length && <p>No drives found.</p>}
      </div>
    </div>
  );
}

