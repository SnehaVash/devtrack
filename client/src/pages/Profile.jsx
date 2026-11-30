
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import './Profile.css';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="profile-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">
            View your account information.
          </p>
        </div>
      </div>

      <Card className="profile-card">
        <div className="profile-card__header">
          <div className="profile-card__avatar">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21a7 7 0 0 1 14 0" />
            </svg>
          </div>

          <div>
            <h2>{user?.name || 'User'}</h2>
            <p>DevTrack account</p>
          </div>
        </div>

        <div className="profile-card__divider" />

        <div className="profile-card__details">
          <div className="profile-card__field">
            <span>Full name</span>
            <strong>{user?.name || 'Not available'}</strong>
          </div>

          <div className="profile-card__field">
            <span>Email address</span>
            <strong>{user?.email || 'Not available'}</strong>
          </div>
        </div>
      </Card>
    </div>
  );
}
