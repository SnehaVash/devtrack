import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';
import './Topbar.css';

export default function Topbar({ onMenuClick }) {
  const { user, logout } = useAuth();

  return (
    <header className="topbar">
      <button className="topbar__menu" onClick={onMenuClick} aria-label="Open navigation">
        ☰
      </button>
      <div className="topbar__spacer" />
      <span className="topbar__user">{user.name}</span>
      <Button variant="ghost" size="sm" onClick={logout}>Log out</Button>
    </header>
  );
}
