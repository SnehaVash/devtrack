
import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';
import { PROJECT_STATUS, PRIORITY } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';
import './ProjectCard.css';

export default function ProjectCard({ project, progress }) {
  const status = PROJECT_STATUS[project.status];
  const priority = PRIORITY[project.priority];

  return (
    <Card as={Link} to={`/projects/${project._id}`} interactive className="project-card">
      <div className="project-card__badges">
        <Badge tone={status.tone}>{status.label}</Badge>
        <Badge tone={priority.tone}>{priority.label} priority</Badge>
      </div>
      <h3 className="project-card__name">{project.name}</h3>
      <p className="project-card__description">{project.description}</p>
      <ProgressBar value={progress} label="Progress" />
      <p className="project-card__due">Due {formatDate(project.dueDate)}</p>
    </Card>
  );
}
