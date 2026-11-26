import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <main className="auth-page">
      <h1 className="page-title">Create your account</h1>
      <p className="page-subtitle">
        The registration form is built in the authentication phase.
      </p>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </main>
  );
}