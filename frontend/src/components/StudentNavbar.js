import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function StudentNavbar() {
  const { logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="role-navbar">
      <Link to="/student" className={isActive('/student') ? 'active' : ''}>
        Profile
      </Link>
      <Link to="/student/drives" className={isActive('/student/drives') ? 'active' : ''}>
        View Available Drives
      </Link>
      <Link to="/student/applications" className={isActive('/student/applications') ? 'active' : ''}>
        My Applications
      </Link>
      <button onClick={logout} className="nav-logout">
        Logout
      </button>
    </nav>
  );
}

