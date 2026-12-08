
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { PRIORITY, TASK_STATUS, toOptions } from '../../utils/constants';
import { formatDate, isOverdue } from '../../utils/helpers';
import './TaskCard.css';

const statusOptions = toOptions(TASK_STATUS);

export default function TaskCard({
  task,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const priority = PRIORITY[task.priority];
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <Card className="task-card">
      <h4 className="task-card__title">{task.title}</h4>

      {task.description && (
        <p className="task-card__description">{task.description}</p>
      )}

      <div className="task-card__meta">
        <Badge tone={priority.tone}>{priority.label}</Badge>

        {task.dueDate && (
          <span
            className={`task-card__due ${overdue ? 'task-card__due--overdue' : ''}`}
          >
            {overdue ? 'Overdue · ' : 'Due '}
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>

      <Input
        as="select"
        aria-label={`Change status of ${task.title}`}
        options={statusOptions}
        value={task.status}
        onChange={(event) =>
          onStatusChange(task._id, event.target.value)
        }
      />

      <div className="task-card__actions">
        <Button
          variant="secondary"
          onClick={() => onEdit(task)}
        >
          Edit
        </Button>

        <Button
          variant="secondary"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
}
