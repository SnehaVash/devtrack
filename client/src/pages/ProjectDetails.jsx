
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import ProjectFormModal from '../components/projects/ProjectFormModal';
import TaskBoard from '../components/tasks/TaskBoard';
import TaskFormModal from '../components/tasks/TaskFormModal';
import { getProject, deleteProject } from '../api/projects';
import { getTasks, updateTask, deleteTask } from '../api/tasks';
import { PROJECT_STATUS, PRIORITY } from '../utils/constants';
import { calculateProgress, formatDate, parseApiError } from '../utils/helpers';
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
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [tasksError, setTasksError] = useState('');
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    let active = true;

    async function fetchProject() {
      setLoading(true);
      setError('');

      try {
        const data = await getProject(projectId);

        if (active) {
          setProject(data);
        }
      } catch (err) {
        if (active) {
          setError(parseApiError(err).message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchProject();

    return () => {
      active = false;
    };
  }, [projectId]);

  useEffect(() => {
  let active = true;

  async function fetchTasks() {
    setTasksLoading(true);
    setTasksError('');

    try {
      const data = await getTasks(projectId);

      if (active) {
        setTasks(data);
      }
    } catch (err) {
      if (active) {
        setTasksError(parseApiError(err).message);
      }
    } finally {
      if (active) {
        setTasksLoading(false);
      }
    }
  }

  fetchTasks();

  return () => {
    active = false;
  };
}, [projectId]);

  async function handleStatusChange(taskId, status) {
  setTasksError('');

  try {
    const updatedTask = await updateTask(taskId, { status });

    setTasks((current) =>
      current.map((task) =>
        task._id === taskId ? updatedTask : task
      )
    );
  } catch (err) {
    setTasksError(parseApiError(err).message);
  }
}

async function handleDeleteTask(taskId) {
  const confirmed = window.confirm(
    'Are you sure you want to delete this task?'
  );

  if (!confirmed) return;

  setTasksError('');

  try {
    await deleteTask(taskId);

    setTasks((current) =>
      current.filter((task) => task._id !== taskId)
    );
  } catch (err) {
    setTasksError(parseApiError(err).message);
  }
}

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"? This will also delete its tasks.`
    );

    if (!confirmed) return;

    setDeleting(true);
    setDeleteError('');

    try {
      await deleteProject(projectId);
      navigate('/projects');
    } catch (err) {
      setDeleteError(parseApiError(err).message);
      setDeleting(false);
    }
  }

  if (loading) {
    return <p className="projects__empty">Loading project...</p>;
  }

  if (error || !project) {
    return (
      <div>
        <h1 className="page-title">Project not found</h1>
        <p className="page-subtitle">
          {error || 'This project could not be found.'}
        </p>
        <Link to="/projects">← Back to projects</Link>
      </div>
    );
  }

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

          <Button
            variant="secondary"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete project'}
          </Button>
        </div>
      </div>

      {deleteError && (
        <p className="form__error">{deleteError}</p>
      )}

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

      {tasksLoading ? (
        <p>Loading tasks...</p>
      ) : tasksError ? (
        <p className="form__error">{tasksError}</p>
      ) : (
        <TaskBoard
            tasks={tasks}
            onStatusChange={handleStatusChange}
            onEdit={(task) => setSelectedTask(task)}
            onDelete={handleDeleteTask}
/>
      )}

      <ProjectFormModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        project={project}
        onSuccess={async () => {
          const updatedProject = await getProject(projectId);
          setProject(updatedProject);
        }}
      />

          <TaskFormModal
          isOpen={isTaskModalOpen || Boolean(selectedTask)}
          onClose={() => {
          setIsTaskModalOpen(false);
          setSelectedTask(null);
    }}
          projectId={projectId}
          task={selectedTask}
          onSuccess={async () => {
            try {
              const updatedTasks = await getTasks(projectId);
              setTasks(updatedTasks);
              setTasksError('');
            }
            catch (err) {
              setTasksError(parseApiError(err).message);
              throw err;;
            }
          }}
        />
    </div>
  );
}
