import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function CompanyNavbar() {
  const { logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <nav className="role-navbar">
      <Link to="/company" className={isActive('/company') && !location.pathname.includes('/applicants') && !location.pathname.includes('/students') ? 'active' : ''}>
        Our Drives
      </Link>
      <Link to="/company" className={isActive('/company') && (location.pathname.includes('/applicants') || location.pathname.includes('/students')) ? 'active' : ''}>
        View Applicants
      </Link>
      <button onClick={logout} className="nav-logout">
        Logout
      </button>
    </nav>
  );
}

