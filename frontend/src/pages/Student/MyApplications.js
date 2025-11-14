import { useEffect, useState } from 'react';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function MyApplications() {
  const { token } = useAuth();
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/student/applications', { token })
      .then(setApplications)
      .catch((err) => setError(err.message));
  }, [token]);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>My Applications</h2>
        <button onClick={() => window.history.back()} className="secondary">
          Back
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="list">
        {applications.map((app) => (
          <div key={app.application_id} className="list-item">
            <div>
              <h3>{app.company_name}</h3>
              <p>{app.title}</p>
            </div>
            <span className={`badge status-${app.status}`}>{app.status}</span>
          </div>
        ))}
        {!applications.length && <p>You have not applied yet.</p>}
      </div>
    </div>
  );
}

