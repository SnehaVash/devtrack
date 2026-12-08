
import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { parseApiError } from '../utils/helpers';

export default function Login() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Already logged in, or just logged in: go to the dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setFieldErrors({});
    setSubmitting(true);

    try {
      await login(form.email, form.password);
    } catch (err) {
      const details = parseApiError(err);
      setFieldErrors(details.fieldErrors);
      // Field errors show under the inputs; anything else shows above the form
      setError(Object.keys(details.fieldErrors).length > 0 ? '' : details.message);
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to continue to your projects."
      footer={<>New to DevTrack? <Link to="/register">Create an account</Link></>}
    >
      <form className="form" onSubmit={handleSubmit}>
        {error && <p className="form__error" role="alert">{error}</p>}
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
          required
        />
        <Input
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={fieldErrors.password}
          required
        />

        <p className="login__forgot-password">
          <Link to="/forgot-password">Forgot password?</Link>
        </p>

        <Button type="submit" fullWidth disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log in'}
        </Button>
      </form>
    </AuthLayout>
  );
}
