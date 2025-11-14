import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function StudentDashboard() {
  const { token, user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/student/me', { token })
      .then(setProfile)
      .catch((err) => setError(err.message));
  }, [token]);

  if (error) {
    return (
      <div className="card">
        <p className="error">{error}</p>
      </div>
    );
  }

  if (!profile) {
    return <div className="card">Loading...</div>;
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Profile Summary</h2>
        <Link to="/student/profile/edit" className="btn-link">
          Edit Profile
        </Link>
      </div>

      <div className="profile-section">
        <h3>Personal Information</h3>
        <div className="profile-grid">
          <div>
            <strong>Roll Number:</strong> {profile.rollno}
          </div>
          <div>
            <strong>Name:</strong> {profile.first_name} {profile.last_name}
          </div>
          <div>
            <strong>Email:</strong> {profile.email}
          </div>
          <div>
            <strong>Phone:</strong> {profile.phone || 'N/A'}
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h3>Academic Information</h3>
        <div className="profile-grid">
          <div>
            <strong>Branch:</strong> {profile.branch_code}
          </div>
          <div>
            <strong>CGPA:</strong> {profile.cgpa || 'N/A'}
          </div>
          <div>
            <strong>Graduation Year:</strong> {profile.graduation_year || 'N/A'}
          </div>
          <div>
            <strong>Placement Status:</strong> <span className="badge">{profile.placement_status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

