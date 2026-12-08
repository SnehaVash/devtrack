
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import api from '../api/axios';
import { parseApiError } from '../utils/helpers';

export default function ResetPassword() {
  const { token } = useParams();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await api.post(`/auth/reset-password/${token}`, {
        password,
      });

      setMessage(res.data.message);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(parseApiError(err).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Choose a new password for your DevTrack account."
      footer={<Link to="/login">Back to login</Link>}
    >
      <form className="form" onSubmit={handleSubmit}>
        {error && <p className="form__error">{error}</p>}
        {message && <p className="form__success">{message}</p>}

        {!message && (
          <>
            <Input
              label="New password"
              type="password"
              name="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
              maxLength={72}
            />

            <Input
              label="Confirm new password"
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />

            <Button type="submit" fullWidth disabled={submitting}>
              {submitting ? 'Resetting...' : 'Reset password'}
            </Button>
          </>
        )}
      </form>
    </AuthLayout>
  );
}
