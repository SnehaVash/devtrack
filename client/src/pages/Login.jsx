import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <main className="auth-page">
      <h1 className="page-title">Log in</h1>
      <p className="page-subtitle">
        The login form is built in the authentication phase.
      </p>
      <p>No account? <Link to="/register">Register</Link></p>
    </main>
  );
}