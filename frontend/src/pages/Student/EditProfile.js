import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function EditProfile() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    dob: '',
    cgpa: '',
    marks_10th: '',
    marks_12th: '',
    graduation_year: '',
    resume_url: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    apiRequest('/student/me', { token })
      .then((profile) => {
        setFormData({
          first_name: profile.first_name || '',
          last_name: profile.last_name || '',
          email: profile.email || '',
          phone: profile.phone || '',
          dob: profile.dob ? profile.dob.split('T')[0] : '',
          cgpa: profile.cgpa || '',
          marks_10th: profile.marks_10th || '',
          marks_12th: profile.marks_12th || '',
          graduation_year: profile.graduation_year || '',
          resume_url: profile.resume_url || '',
        });
      })
      .catch((err) => setError(err.message));
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await apiRequest('/student/me', {
        method: 'PUT',
        token,
        body: formData,
      });
      setMessage('Profile updated successfully!');
      setTimeout(() => {
        navigate('/student/profile');
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Edit Profile</h2>
      {error && <p className="error">{error}</p>}
      {message && <p className="info">{message}</p>}

      <form onSubmit={handleSubmit} className="form">
        <div className="form-row">
          <label>
            First Name
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Last Name
            <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} />
          </label>
        </div>

        <div className="form-row">
          <label>
            Email
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>
          <label>
            Phone
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
          </label>
        </div>

        <label>
          Date of Birth
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
        </label>

        <div className="form-row">
          <label>
            CGPA
            <input
              type="number"
              name="cgpa"
              step="0.01"
              min="0"
              max="10"
              value={formData.cgpa}
              onChange={handleChange}
            />
          </label>
          <label>
            Graduation Year
            <input
              type="number"
              name="graduation_year"
              min="2020"
              max="2030"
              value={formData.graduation_year}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            10th Marks (%)
            <input
              type="number"
              name="marks_10th"
              step="0.01"
              min="0"
              max="100"
              value={formData.marks_10th}
              onChange={handleChange}
            />
          </label>
          <label>
            12th Marks (%)
            <input
              type="number"
              name="marks_12th"
              step="0.01"
              min="0"
              max="100"
              value={formData.marks_12th}
              onChange={handleChange}
            />
          </label>
        </div>

        <label>
          Resume/LinkedIn URL
          <input type="url" name="resume_url" value={formData.resume_url} onChange={handleChange} />
        </label>

        <div className="actions" style={{ marginTop: '1.5rem' }}>
          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
          <button type="button" onClick={() => navigate('/student')} className="secondary">
            Back
          </button>
        </div>
      </form>
    </div>
  );
}

