import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './NavBar.css';

const NavBar = () => {
  const { token, role, logout, customer } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          SwiftParcel
        </Link>
        <div className="navbar-menu">
          {token ? (
            <>
              <Link to="/book" className="navbar-link">Book Parcel</Link>
              <Link to="/my-parcels" className="navbar-link">My Parcels</Link>
              {role === 'agent' && (
                <Link to="/agent" className="navbar-link">Agent Panel</Link>
              )}
              <span className="navbar-user">Hello, {customer?.name || 'User'}</span>
              <button onClick={handleLogout} className="btn btn-danger">Logout</button>
            </>
          ) : (
            <Link to="/" className="navbar-link">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
