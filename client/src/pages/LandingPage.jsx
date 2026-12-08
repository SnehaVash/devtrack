
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

const features = [
  {
    icon: '▦',
    title: 'Project Management',
    description:
      'Create projects, organize your work, and keep everything in one place.',
  },
  {
    icon: '✓',
    title: 'Task Tracking',
    description:
      'Break projects into manageable tasks and track their progress.',
  },
  {
    icon: '◷',
    title: 'Progress Monitoring',
    description:
      'Stay updated on pending work, completed tasks, and project progress.',
  },
  {
    icon: '↗',
    title: 'Dashboard Analytics',
    description:
      'Get a clear overview of your projects and tasks through one dashboard.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Create a project',
    description: 'Start by creating a project for the work you want to manage.',
  },
  {
    number: '02',
    title: 'Add and organize tasks',
    description: 'Break your project into tasks and keep track of each one.',
  },
  {
    number: '03',
    title: 'Track your progress',
    description: 'Monitor completed work and see how your projects are progressing.',
  },
];

export default function LandingPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return <main className="landing-loading">Loading...</main>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="landing">
      <header className="landing__header">
        <Link to="/" className="landing__brand">
          <span className="landing__logo">D</span>
          <span>DevTrack</span>
        </Link>

        <nav className="landing__nav">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <div className="landing__header-actions">
          <Link to="/login" className="landing__login">
            Log in
          </Link>
          <Link to="/register" className="landing__button landing__button--small">
            Get Started
          </Link>
        </div>
      </header>

      <main>
        <section className="landing__hero">
          <div className="landing__hero-content">
            <span className="landing__eyebrow">
              SIMPLE PROJECT MANAGEMENT
            </span>

            <h1>
              Plan your work.
              <br />
              Track your <span>progress.</span>
            </h1>

            <p className="landing__hero-description">
              Manage projects, organize tasks, and keep your team on track
              with DevTrack. Everything you need to stay organized in one place.
            </p>

            <div className="landing__hero-actions">
              <Link to="/register" className="landing__button">
                Get Started <span>→</span>
              </Link>
              <Link to="/login" className="landing__secondary-button">
                Log in to your account
              </Link>
            </div>

            <p className="landing__hero-note">
              Organize your work. Stay focused. Make progress.
            </p>
          </div>

          <div className="landing__preview">
            <div className="preview__window">
              <div className="preview__topbar">
                <div className="preview__dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span>DevTrack Dashboard</span>
                <span className="preview__avatar">S</span>
              </div>

              <div className="preview__body">
                <aside className="preview__sidebar">
                  <div className="preview__side-brand">
                    <span>D</span> DevTrack
                  </div>
                  <div className="preview__side-link preview__side-link--active">
                    ▦ Dashboard
                  </div>
                  <div className="preview__side-link">▤ Projects</div>
                </aside>

                <div className="preview__content">
                  <div className="preview__heading">
                    <div>
                      <span>OVERVIEW</span>
                      <h3>Dashboard</h3>
                    </div>
                    <span className="preview__date">This month</span>
                  </div>

                  <div className="preview__stats">
                    <div className="preview__stat">
                      <span>Total Projects</span>
                      <strong>08</strong>
                    </div>
                    <div className="preview__stat">
                      <span>Total Tasks</span>
                      <strong>24</strong>
                    </div>
                    <div className="preview__stat">
                      <span>Completed</span>
                      <strong>16</strong>
                    </div>
                  </div>

                  <div className="preview__project">
                    <div className="preview__project-heading">
                      <strong>Project Progress</strong>
                      <span>View all</span>
                    </div>

                    <div className="preview__project-row">
                      <div>
                        <strong>Website Redesign</strong>
                        <span>8 of 10 tasks completed</span>
                      </div>
                      <strong>80%</strong>
                    </div>
                    <div className="preview__progress">
                      <span style={{ width: '80%' }} />
                    </div>

                    <div className="preview__project-row">
                      <div>
                        <strong>Mobile Application</strong>
                        <span>5 of 10 tasks completed</span>
                      </div>
                      <strong>50%</strong>
                    </div>
                    <div className="preview__progress">
                      <span style={{ width: '50%' }} />
                    </div>

                    <div className="preview__project-row">
                      <div>
                        <strong>Marketing Campaign</strong>
                        <span>3 of 4 tasks completed</span>
                      </div>
                      <strong>75%</strong>
                    </div>
                    <div className="preview__progress">
                      <span style={{ width: '75%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="landing__preview-decoration" />
          </div>
        </section>

        <section className="landing__features" id="features">
          <div className="landing__section-heading">
            <span className="landing__eyebrow">WHAT YOU CAN DO</span>
            <h2>Everything you need to stay organized</h2>
            <p>
              Manage your projects from start to finish with simple,
              practical tools.
            </p>
          </div>

          <div className="landing__feature-grid">
            {features.map((feature) => (
              <article className="landing__feature-card" key={feature.title}>
                <span className="landing__feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing__steps" id="how-it-works">
          <div className="landing__section-heading">
            <span className="landing__eyebrow">GETTING STARTED</span>
            <h2>How DevTrack works</h2>
            <p>Three simple steps to organize and manage your work.</p>
          </div>

          <div className="landing__steps-grid">
            {steps.map((step) => (
              <article className="landing__step" key={step.number}>
                <span className="landing__step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing__cta">
          <h2>Ready to organize your work?</h2>
          <p>
            Start managing your projects and tracking your progress with DevTrack.
          </p>
          <Link to="/register" className="landing__button landing__button--light">
            Create Your Account <span>→</span>
          </Link>
        </section>
      </main>

      <footer className="landing__footer">
        <Link to="/" className="landing__brand">
          <span className="landing__logo">D</span>
          <span>DevTrack</span>
        </Link>
        <p>Plan smarter. Track progress. Deliver better.</p>
        <span>© {new Date().getFullYear()} DevTrack</span>
      </footer>
    </div>
  );
}
