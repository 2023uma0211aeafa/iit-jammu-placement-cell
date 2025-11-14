import { useState } from 'react';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function CreateDrive() {
  const { token } = useAuth();
  const [form, setForm] = useState({
    company_id: 1,
    title: '',
    description: '',
    drive_type: 'placement',
    Min_CGPA: '',
    Max_Backlogs: '',
    Allowed_Grad_Year: '',
    application_start: '',
    application_end: '',
    drive_date: '',
    location: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await apiRequest('/staff/drives', { method: 'POST', token, body: form });
      setMessage('Drive created!');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Create Drive</h2>
        <button onClick={() => window.history.back()} className="secondary">
          Back
        </button>
      </div>
      {message && <p className="info">{message}</p>}
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Company ID
          <input name="company_id" value={form.company_id} onChange={handleChange} />
        </label>
        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>
        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} />
        </label>
        <label>
          Drive Type
          <select name="drive_type" value={form.drive_type} onChange={handleChange}>
            <option value="placement">Placement</option>
            <option value="internship">Internship</option>
            <option value="pool">Pool</option>
            <option value="ppt">PPT</option>
          </select>
        </label>
        <div className="grid-2">
          <label>
            Min CGPA
            <input name="Min_CGPA" value={form.Min_CGPA} onChange={handleChange} />
          </label>
          <label>
            Max Backlogs
            <input name="Max_Backlogs" value={form.Max_Backlogs} onChange={handleChange} />
          </label>
        </div>
        <label>
          Allowed Graduation Year
          <input name="Allowed_Grad_Year" value={form.Allowed_Grad_Year} onChange={handleChange} />
        </label>
        <div className="grid-3">
          <label>
            Application Start
            <input type="date" name="application_start" value={form.application_start} onChange={handleChange} />
          </label>
          <label>
            Application End
            <input type="date" name="application_end" value={form.application_end} onChange={handleChange} />
          </label>
          <label>
            Drive Date
            <input type="date" name="drive_date" value={form.drive_date} onChange={handleChange} />
          </label>
        </div>
        <label>
          Location
          <input name="location" value={form.location} onChange={handleChange} />
        </label>
        <button type="submit">Save Drive</button>
      </form>
    </div>
  );
}

