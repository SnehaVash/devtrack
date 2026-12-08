import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="auth-page">
      <h1 className="page-title">Page not found</h1>
      <p><Link to="/">Back to dashboard</Link></p>
    </main>
  );
}