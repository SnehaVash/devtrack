
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import { sampleProjects, sampleTasks } from '../data/sampleData';
import { PROJECT_STATUS } from '../utils/constants';
import { calculateProgress } from '../utils/helpers';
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
  // Temporary: computed from sample data. Phase 8 replaces this with API statistics.
  const stats = [
    { label: 'Total projects', value: sampleProjects.length },
    { label: 'Active projects', value: sampleProjects.filter((p) => p.status === 'active').length },
    { label: 'Completed projects', value: sampleProjects.filter((p) => p.status === 'completed').length },
    { label: 'Total tasks', value: sampleTasks.length },
    { label: 'Pending tasks', value: sampleTasks.filter((t) => t.status !== 'completed').length },
    { label: 'Completed tasks', value: sampleTasks.filter((t) => t.status === 'completed').length },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">A snapshot of your projects and tasks.</p>
        </div>
      </div>

      <div className="dashboard__stats">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>

      <Card
        title="Project progress"
        action={<Link to="/projects" className="dashboard__link">View all</Link>}
      >
        <ul className="dashboard__progress-list">
          {sampleProjects.map((project) => {
            const status = PROJECT_STATUS[project.status];
            const progress = calculateProgress(
              sampleTasks.filter((task) => task.project === project._id)
            );

            return (
              <li key={project._id}>
                <div className="dashboard__progress-head">
                  <Link to={`/projects/${project._id}`} className="dashboard__project-name">
                    {project.name}
                  </Link>
                  <Badge tone={status.tone}>{status.label}</Badge>
                </div>
                <ProgressBar value={progress} />
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
