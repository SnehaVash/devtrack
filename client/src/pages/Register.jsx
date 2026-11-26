
import { Link } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Register() {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Registration is wired up in Phase 5.
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start tracking your projects in minutes."
      footer={<>Already registered? <Link to="/login">Log in</Link></>}
    >
      <form className="form" onSubmit={handleSubmit}>
        <Input label="Full name" name="name" placeholder="Your name" autoComplete="name" required />
        <Input label="Email" type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
        <Input label="Password" type="password" name="password" autoComplete="new-password" required />
        <Button type="submit" fullWidth>Create account</Button>
      </form>
    </AuthLayout>
  );
}
