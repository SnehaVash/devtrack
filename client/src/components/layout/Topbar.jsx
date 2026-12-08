
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Topbar.css';

export default function Topbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const profileRef = useRef(null);

  const pageTitle = pathname.startsWith('/projects/')
    ? 'Project Details'
    : pathname === '/projects'
      ? 'Projects'
      : pathname === '/profile'
        ? 'My Profile'
        : 'Dashboard';

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  function handleLogout() {
    setMenuOpen(false);
    logout();
  }

  return (
    <header className="topbar">
      <button
        className="topbar__menu"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        ☰
      </button>

      <div className="topbar__heading">
        <span className="topbar__workspace">
          DEVTRACK WORKSPACE
        </span>
        <h2 className="topbar__page-title">{pageTitle}</h2>
      </div>

      <div className="topbar__spacer" />

      <div className="topbar__profile" ref={profileRef}>
        <button
          className="topbar__profile-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open profile menu"
          aria-expanded={menuOpen}
          aria-haspopup="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M5 21a7 7 0 0 1 14 0" />
          </svg>
        </button>

        {menuOpen && (
          <div className="topbar__dropdown">
            <div className="topbar__account">
              <strong>{user?.name || 'User'}</strong>
              <span>{user?.email || ''}</span>
            </div>

            <div className="topbar__dropdown-divider" />

            <Link
              to="/profile"
              className="topbar__dropdown-link"
              onClick={() => setMenuOpen(false)}
            >
              <span>♙</span>
              View Profile
            </Link>

            <button
              className="topbar__dropdown-link topbar__logout"
              onClick={handleLogout}
            >
              <span>↪</span>
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
