import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function CompanyViewApplicants() {
  const { driveId } = useParams();
  const { token } = useAuth();
  const [applicants, setApplicants] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest(`/company/drives/${driveId}/applicants`, { token })
      .then(setApplicants)
      .catch((err) => setError(err.message));
  }, [driveId, token]);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Applicants</h2>
        <button onClick={() => window.history.back()} className="secondary">
          Back
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="list">
        {applicants.map((app) => (
          <div key={app.application_id} className="list-item">
            <div>
              <h3>
                {app.first_name} {app.last_name}
              </h3>
              <p>{app.email} • {app.rollno}</p>
            </div>
            <div className="actions">
              <span className="badge">{app.status}</span>
              <Link to={`/company/students/${app.student_id}`} className="btn-link">
                View Profile
              </Link>
            </div>
          </div>
        ))}
        {!applicants.length && <p>No applicants yet.</p>}
      </div>
    </div>
  );
}

