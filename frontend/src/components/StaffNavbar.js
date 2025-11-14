import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function StaffNavbar() {
  const { logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <nav className="role-navbar">
      <Link to="/staff" className={isActive('/staff') && location.pathname === '/staff' ? 'active' : ''}>
        Dashboard
      </Link>
      <Link to="/staff/create-drive" className={isActive('/staff/create-drive') ? 'active' : ''}>
        Create New Drive
      </Link>
      <Link to="/staff/drives" className={isActive('/staff/drives') ? 'active' : ''}>
        Manage Drives
      </Link>
      <button onClick={logout} className="nav-logout">
        Logout
      </button>
    </nav>
  );
}

