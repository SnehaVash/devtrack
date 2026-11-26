
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import ProjectFormModal from '../components/projects/ProjectFormModal';
import TaskBoard from '../components/tasks/TaskBoard';
import TaskFormModal from '../components/tasks/TaskFormModal';
import { sampleProjects, sampleTasks } from '../data/sampleData';
import { PROJECT_STATUS, PRIORITY } from '../utils/constants';
import { calculateProgress, formatDate } from '../utils/helpers';
import './ProjectDetails.css';

function MetaItem({ label, children }) {
  return (
    <div>
      <span className="project-details__meta-label">{label}</span>
      <div className="project-details__meta-value">{children}</div>
    </div>
  );
}

export default function ProjectDetails() {
  const { projectId } = useParams();
  const project = sampleProjects.find((item) => item._id === projectId);

  const [tasks, setTasks] = useState(() =>
    sampleTasks.filter((task) => task.project === projectId)
  );
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  if (!project) {
    return (
      <div>
        <h1 className="page-title">Project not found</h1>
        <p className="page-subtitle">
          <Link to="/projects">← Back to projects</Link>
        </p>
      </div>
    );
  }

  const handleStatusChange = (taskId, status) => {
    setTasks((current) =>
      current.map((task) =>
        task._id === taskId ? { ...task, status } : task
      )
    );
  };

  const status = PROJECT_STATUS[project.status];
  const priority = PRIORITY[project.priority];
  const completedCount = tasks.filter(
    (task) => task.status === 'completed'
  ).length;

  return (
    <div>
      <Link to="/projects" className="project-details__back">
        ← Back to projects
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">{project.name}</h1>
          <p className="page-subtitle">{project.description}</p>
        </div>

        <div className="project-details__actions">
          <Button
            variant="secondary"
            onClick={() => setIsProjectModalOpen(true)}
          >
            Edit project
          </Button>

          <Button onClick={() => setIsTaskModalOpen(true)}>
            Add task
          </Button>
        </div>
      </div>

      <Card className="project-details__summary">
        <div className="project-details__meta">
          <MetaItem label="Status">
            <Badge tone={status.tone}>{status.label}</Badge>
          </MetaItem>

          <MetaItem label="Priority">
            <Badge tone={priority.tone}>{priority.label}</Badge>
          </MetaItem>

          <MetaItem label="Start date">
            {formatDate(project.startDate)}
          </MetaItem>

          <MetaItem label="Due date">
            {formatDate(project.dueDate)}
          </MetaItem>
        </div>

        <ProgressBar
          value={calculateProgress(tasks)}
          label={`${completedCount} of ${tasks.length} tasks completed`}
        />
      </Card>

      <h2 className="project-details__section-title">Tasks</h2>

      <TaskBoard
        tasks={tasks}
        onStatusChange={handleStatusChange}
      />

      <ProjectFormModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        project={project}
      />

      <TaskFormModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
      />
    </div>
  );
}
