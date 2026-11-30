
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import ProjectFormModal from '../components/projects/ProjectFormModal';
import { getDashboardStats } from '../api/dashboard';
import { PROJECT_STATUS } from '../utils/constants';
import './Dashboard.css';

const statItems = [
  { key: 'totalProjects', label: 'Total projects', icon: '▦' },
  { key: 'activeProjects', label: 'Active projects', icon: '◷' },
  { key: 'completedProjects', label: 'Completed projects', icon: '✓' },
  { key: 'totalTasks', label: 'Total tasks', icon: '☷' },
  { key: 'pendingTasks', label: 'Pending tasks', icon: '◌' },
  { key: 'completedTasks', label: 'Completed tasks', icon: '✓' },
];

function StatCard({ label, value, icon }) {
  return (
    <Card className="stat-card">
      <div className="stat-card__top">
        <span className="stat-card__label">{label}</span>
        <span className="stat-card__icon">{icon}</span>
      </div>
      <p className="stat-card__value">{value}</p>
    </Card>
  );
}

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        const data = await getDashboardStats();

        if (isMounted) {
          setDashboardData(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message || 'Unable to load dashboard data.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, [refreshKey]);

  if (loading) {
    return <p className="dashboard__message">Loading your dashboard...</p>;
  }

  if (error) {
    return <p className="form-error">{error}</p>;
  }

  if (!dashboardData) {
    return null;
  }

  const { stats, projectProgress } = dashboardData;

  const completionPercentage =
    stats.totalTasks > 0
      ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
      : 0;

  return (
    <div className="dashboard">
      <div className="dashboard__welcome">
        <div>
          <span className="dashboard__eyebrow">WORKSPACE OVERVIEW</span>
          <h1 className="page-title">Welcome back!</h1>
          <p className="page-subtitle">
            Here's what's happening with your projects today.
          </p>
        </div>

        <Button onClick={() => setIsModalOpen(true)}>
          + Create project
        </Button>
      </div>

      <section className="dashboard__section">
        <div className="dashboard__section-heading">
          <div>
            <h2>At a glance</h2>
            <p>Your projects and tasks in numbers.</p>
          </div>
        </div>

        <div className="dashboard__stats">
          {statItems.map((item) => (
            <StatCard
              key={item.key}
              label={item.label}
              value={stats[item.key]}
              icon={item.icon}
            />
          ))}
        </div>
      </section>

      <div className="dashboard__main-grid">
        <Card
          title="Project progress"
          action={
            <Link to="/projects" className="dashboard__link">
              View all →
            </Link>
          }
        >
          {projectProgress.length === 0 ? (
            <div className="dashboard__empty">
              <span>▦</span>
              <h3>No projects yet</h3>
              <p>Create your first project to start tracking progress.</p>
              <Link to="/projects">Go to projects →</Link>
            </div>
          ) : (
            <ul className="dashboard__progress-list">
              {projectProgress.map((project) => {
                const status = PROJECT_STATUS[project.status];

                return (
                  <li key={project._id} className="dashboard__project">
                    <div className="dashboard__progress-head">
                      <div>
                        <Link
                          to={`/projects/${project._id}`}
                          className="dashboard__project-name"
                        >
                          {project.name}
                        </Link>
                        <p className="dashboard__project-subtitle">
                          Project completion
                        </p>
                      </div>

                      {status && (
                        <Badge tone={status.tone}>
                          {status.label}
                        </Badge>
                      )}
                    </div>

                    <div className="dashboard__progress-bar">
                      <ProgressBar value={project.progress} />
                      <span>{project.progress}%</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card title="Task overview">
          <div className="dashboard__task-overview">
            <div className="dashboard__completion">
              <div>
                <span className="dashboard__completion-label">
                  Overall completion
                </span>
                <strong>{completionPercentage}%</strong>
              </div>

              <div className="dashboard__completion-track">
                <span
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>

            <div className="dashboard__task-stats">
              <div className="dashboard__task-item">
                <span className="dashboard__task-dot dashboard__task-dot--complete" />
                <div>
                  <strong>{stats.completedTasks}</strong>
                  <span>Completed tasks</span>
                </div>
              </div>

              <div className="dashboard__task-item">
                <span className="dashboard__task-dot dashboard__task-dot--pending" />
                <div>
                  <strong>{stats.pendingTasks}</strong>
                  <span>Pending tasks</span>
                </div>
              </div>
            </div>

            {stats.totalTasks === 0 && (
              <p className="dashboard__task-note">
                Your task overview will appear here once you add tasks.
              </p>
            )}
          </div>
        </Card>
      </div>

      <ProjectFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => setRefreshKey((current) => current + 1)}
      />
    </div>
  );
}
