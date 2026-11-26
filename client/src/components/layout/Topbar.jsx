import './Topbar.css';

export default function Topbar({ onMenuClick }) {
  return (
    <header className="topbar">
      <button
        className="topbar__menu"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        ☰
      </button>

      <div className="topbar__spacer" />

      {/* The user menu and logout button are added in the authentication phase */}
    </header>
  );
}