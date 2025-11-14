import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';

const identifierLabels = {
  student: 'Email',
  staff: 'Username',
  company: 'Username',
};

const roleRoutes = {
  student: '/student',
  staff: '/staff',
  company: '/company',
};

export default function Login() {
  const [role, setRole] = useState('student');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: { role, identifier, password },
      });
      login({ token: data.token, role: data.role, user: data.user });
      navigate(roleRoutes[role]);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <h2>Placement Portal Login</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Role
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="staff">Staff</option>
            <option value="company">Company</option>
          </select>
        </label>
        <label>
          {identifierLabels[role]}
          <input
            type={role === 'student' ? 'email' : 'text'}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

