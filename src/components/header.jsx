import { NavLink, useNavigate } from 'react-router-dom';
import { isLoggedIn, getCurrentUser, logout } from '../utils/auth';

/**
 * Header Component
 * Navigation bar with authentication-aware menu
 * Shows different options based on login status
 */
function Header() {
  const navigate = useNavigate();
  const userLoggedIn = isLoggedIn();
  const currentUser = getCurrentUser();

  /**
   * Handle user logout
   * Clears session and redirects to login page
   */
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header>
      <div className="header-content">
        <h1>Product Store</h1>
        <nav>
          <ul className="nav-links">
            {/* Always show Products link */}
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
              >
                Products
              </NavLink>
            </li>

            {/* Show Login/Signup links only when not logged in */}
            {!userLoggedIn && (
              <>
                <li>
                  <NavLink 
                    to="/login" 
                    className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                  >
                    Login
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/signup" 
                    className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                  >
                    Signup
                  </NavLink>
                </li>
              </>
            )}

            {/* Show user info and logout when logged in */}
            {userLoggedIn && (
              <>
                <li className="user-welcome">
                  Welcome, {currentUser?.firstName || 'User'}!
                </li>
                <li>
                  <button 
                    onClick={handleLogout}
                    className="nav-item logout-btn"
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
