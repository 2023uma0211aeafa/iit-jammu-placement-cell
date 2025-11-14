import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function SearchStudents() {
  const { token } = useAuth();
  const [searchParams, setSearchParams] = useState({ name: '', rollno: '', email: '', branch: '' });
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (searchParams.name) params.append('name', searchParams.name);
      if (searchParams.rollno) params.append('rollno', searchParams.rollno);
      if (searchParams.email) params.append('email', searchParams.email);
      if (searchParams.branch) params.append('branch', searchParams.branch);

      const queryString = params.toString();
      const results = await apiRequest(`/staff/students${queryString ? `?${queryString}` : ''}`, { token });
      setStudents(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Search Students</h2>
        <button onClick={() => window.history.back()} className="secondary">
          Back
        </button>
      </div>
      <form onSubmit={handleSearch} className="search-form">
        <div className="form-row">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={searchParams.name}
              onChange={handleChange}
              placeholder="First or last name"
            />
          </div>
          <div className="form-group">
            <label>Roll Number</label>
            <input
              type="text"
              name="rollno"
              value={searchParams.rollno}
              onChange={handleChange}
              placeholder="e.g., B19CS001"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={searchParams.email}
              onChange={handleChange}
              placeholder="student@iitjammu.ac.in"
            />
          </div>
          <div className="form-group">
            <label>Branch</label>
            <input
              type="text"
              name="branch"
              value={searchParams.branch}
              onChange={handleChange}
              placeholder="e.g., CSE"
            />
          </div>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
        <button
          type="button"
          onClick={() => {
            setSearchParams({ name: '', rollno: '', email: '', branch: '' });
            setStudents([]);
          }}
          className="secondary"
        >
          Clear
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {students.length > 0 && (
        <div className="list" style={{ marginTop: '20px' }}>
          <h3>Results ({students.length})</h3>
          {students.map((student) => (
            <div key={student.student_id} className="list-item">
              <div>
                <h3>
                  {student.first_name} {student.last_name}
                </h3>
                <p>
                  {student.rollno} • {student.email} • {student.branch_code}
                </p>
                <small>
                  CGPA: {student.cgpa || 'N/A'} • Graduation: {student.graduation_year || 'N/A'} • Status:{' '}
                  {student.placement_status}
                </small>
              </div>
              <Link to={`/staff/students/${student.student_id}`} className="btn-link">
                View Profile
              </Link>
            </div>
          ))}
        </div>
      )}

      {!loading && students.length === 0 && !error && (
        <p style={{ marginTop: '20px', color: '#666' }}>Enter search criteria and click Search to find students.</p>
      )}
    </div>
  );
}

