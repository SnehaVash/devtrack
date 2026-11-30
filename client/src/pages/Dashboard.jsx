
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import { getDashboardStats } from '../api/dashboard';
import { PROJECT_STATUS } from '../utils/constants';
import './Dashboard.css';

function StatCard({ label, value }) {
  return (
    <Card className="stat-card">
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">{value}</p>
    </Card>
  );
}

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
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
  }, []);

  const stats = dashboardData
    ? [
        { label: 'Total projects', value: dashboardData.stats.totalProjects },
        { label: 'Active projects', value: dashboardData.stats.activeProjects },
        { label: 'Completed projects', value: dashboardData.stats.completedProjects },
        { label: 'Total tasks', value: dashboardData.stats.totalTasks },
        { label: 'Pending tasks', value: dashboardData.stats.pendingTasks },
        { label: 'Completed tasks', value: dashboardData.stats.completedTasks },
      ]
    : [];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            A snapshot of your projects and tasks.
          </p>
        </div>
      </div>

      {loading && <p>Loading dashboard...</p>}

      {error && <p className="form-error">{error}</p>}

      {!loading && !error && dashboardData && (
        <>
          <div className="dashboard__stats">
            {stats.map((stat) => (
              <StatCard
                key={stat.label}
                label={stat.label}
                value={stat.value}
              />
            ))}
          </div>

          <Card
            title="Project progress"
            action={
              <Link to="/projects" className="dashboard__link">
                View all
              </Link>
            }
          >
            {dashboardData.projectProgress.length === 0 ? (
              <p>No projects yet. Create a project to see its progress here.</p>
            ) : (
              <ul className="dashboard__progress-list">
                {dashboardData.projectProgress.map((project) => {
                  const status = PROJECT_STATUS[project.status];

                  return (
                    <li key={project._id}>
                      <div className="dashboard__progress-head">
                        <Link
                          to={`/projects/${project._id}`}
                          className="dashboard__project-name"
                        >
                          {project.name}
                        </Link>

                        {status && (
                          <Badge tone={status.tone}>
                            {status.label}
                          </Badge>
                        )}
                      </div>

                      <ProgressBar value={project.progress} />
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
