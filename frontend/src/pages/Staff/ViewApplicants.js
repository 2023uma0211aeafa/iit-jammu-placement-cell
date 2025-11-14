import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function StaffViewApplicants() {
  const { driveId } = useParams();
  const { token } = useAuth();
  const [applicants, setApplicants] = useState([]);
  const [message, setMessage] = useState('');

  const load = () =>
    apiRequest(`/staff/drives/${driveId}/applications`, { token })
      .then(setApplicants)
      .catch((err) => setMessage(err.message));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [driveId]);

  const updateStatus = async (applicationId, status) => {
    setMessage('');
    try {
      await apiRequest(`/staff/applications/${applicationId}/status`, {
        method: 'PATCH',
        token,
        body: { status },
      });
      setMessage(`Status set to ${status}`);
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Applicants for Drive #{driveId}</h2>
        <button onClick={() => window.history.back()} className="secondary">
          Back
        </button>
      </div>
      {message && <p className="info">{message}</p>}
      <div className="list">
        {applicants.map((app) => (
          <div key={app.application_id} className="list-item">
            <div>
              <h3>
                {app.first_name} {app.last_name}
              </h3>
              <p>
                {app.email} • {app.rollno}
              </p>
              <small>Status: {app.status}</small>
            </div>
            <div className="actions">
              <Link to={`/staff/students/${app.student_id}`} className="btn-link">
                View Profile
              </Link>
              <button onClick={() => updateStatus(app.application_id, 'shortlisted')}>Shortlist</button>
              <button onClick={() => updateStatus(app.application_id, 'rejected')} className="secondary">
                Reject
              </button>
            </div>
          </div>
        ))}
        {!applicants.length && <p>No applicants yet.</p>}
      </div>
    </div>
  );
}

