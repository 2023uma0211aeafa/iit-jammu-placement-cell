import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function CompanyViewStudentProfile() {
  const { studentId } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest(`/company/students/${studentId}`, { token })
      .then(setStudent)
      .catch((err) => setError(err.message));
  }, [studentId, token]);

  if (error) {
    return (
      <div className="card">
        <p className="error">{error}</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  if (!student) {
    return <div className="card">Loading...</div>;
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Student Profile</h2>
        <button onClick={() => navigate(-1)} className="secondary">Back</button>
      </div>

      <div className="profile-section">
        <h3>Personal Information</h3>
        <div className="profile-grid">
          <div>
            <strong>Roll Number:</strong> {student.rollno}
          </div>
          <div>
            <strong>Name:</strong> {student.first_name} {student.last_name}
          </div>
          <div>
            <strong>Email:</strong> {student.email}
          </div>
          <div>
            <strong>Phone:</strong> {student.phone || 'N/A'}
          </div>
          <div>
            <strong>Date of Birth:</strong> {student.dob ? new Date(student.dob).toLocaleDateString() : 'N/A'}
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h3>Academic Information</h3>
        <div className="profile-grid">
          <div>
            <strong>Branch:</strong> {student.branch_code}
          </div>
          <div>
            <strong>CGPA:</strong> {student.cgpa || 'N/A'}
          </div>
          <div>
            <strong>10th Marks:</strong> {student.marks_10th ? `${student.marks_10th}%` : 'N/A'}
          </div>
          <div>
            <strong>12th Marks:</strong> {student.marks_12th ? `${student.marks_12th}%` : 'N/A'}
          </div>
          <div>
            <strong>Graduation Year:</strong> {student.graduation_year || 'N/A'}
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h3>Additional Information</h3>
        <div className="profile-grid">
          <div>
            <strong>Resume/LinkedIn:</strong>{' '}
            {student.resume_url ? (
              <a href={student.resume_url} target="_blank" rel="noopener noreferrer">
                View Profile
              </a>
            ) : (
              'N/A'
            )}
          </div>
          <div>
            <strong>Placement Status:</strong> <span className="badge">{student.placement_status}</span>
          </div>
          <div>
            <strong>Verified:</strong> {student.is_verified ? 'Yes' : 'No'}
          </div>
        </div>
      </div>
    </div>
  );
}

