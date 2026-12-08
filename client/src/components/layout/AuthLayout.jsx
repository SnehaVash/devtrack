
import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import './AuthLayout.css';

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <main className="auth-layout">
      <div className="auth-layout__inner">
        <Link to="/" className="auth-layout__brand">DevTrack</Link>
        <Card>
          <h1 className="auth-layout__title">{title}</h1>
          <p className="auth-layout__subtitle">{subtitle}</p>
          {children}
        </Card>
        <p className="auth-layout__footer">{footer}</p>
      </div>
    </main>
  );
}
