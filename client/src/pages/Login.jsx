
import { Link } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Login() {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Authentication is wired up in Phase 5.
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to continue to your projects."
      footer={<>New to DevTrack? <Link to="/register">Create an account</Link></>}
    >
      <form className="form" onSubmit={handleSubmit}>
        <Input label="Email" type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
        <Input label="Password" type="password" name="password" autoComplete="current-password" required />
        <Button type="submit" fullWidth>Log in</Button>
      </form>
    </AuthLayout>
  );
}
