import { useEffect, useState } from 'react';
import { apiRequest } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function ViewDrives() {
  const { token } = useAuth();
  const [drives, setDrives] = useState([]);
  const [allDrives, setAllDrives] = useState([]);
  const [companyFilter, setCompanyFilter] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadDrives();
  }, [token]);

  const loadDrives = async () => {
    try {
      const data = await apiRequest('/student/drives', { token });
      setAllDrives(data);
      setDrives(data);
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const params = companyFilter ? `?company=${encodeURIComponent(companyFilter)}` : '';
      const data = await apiRequest(`/student/drives${params}`, { token });
      setDrives(data);
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleClear = () => {
    setCompanyFilter('');
    setDrives(allDrives);
  };

  const handleApply = async (driveId) => {
    setMessage('');
    try {
      await apiRequest('/student/applications', {
        method: 'POST',
        token,
        body: { driveId },
      });
      setMessage('Application submitted!');
      loadDrives();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Available Drives</h2>
        <button onClick={() => window.history.back()} className="secondary">
          Back
        </button>
      </div>
      
      <form onSubmit={handleSearch} className="search-form" style={{ marginBottom: '20px' }}>
        <div className="form-row">
          <div className="form-group">
            <label>Search by Company</label>
            <input
              type="text"
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              placeholder="e.g., TechNova, Google, Microsoft"
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit">Search</button>
          <button type="button" onClick={handleClear} className="secondary">
            Clear
          </button>
        </div>
      </form>

      {message && <p className={message.includes('submitted') ? 'info' : 'error'}>{message}</p>}
      
      <div className="list">
        {drives.map((drive) => (
          <div key={drive.drive_id} className="list-item">
            <div>
              <h3>{drive.title}</h3>
              <p>
                <strong>Company:</strong> {drive.company_name || 'N/A'}
              </p>
              <p>{drive.description}</p>
              <small>
                Type: {drive.drive_type || 'N/A'} | Min CGPA: {drive.Min_CGPA || 'N/A'} | Apply by{' '}
                {drive.application_end ? new Date(drive.application_end).toLocaleDateString() : 'N/A'}
              </small>
            </div>
            <button onClick={() => handleApply(drive.drive_id)}>Apply</button>
          </div>
        ))}
        {!drives.length && <p>No drives found. {companyFilter && 'Try a different company name.'}</p>}
      </div>
    </div>
  );
}

