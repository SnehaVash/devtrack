
import TaskCard from './TaskCard';
import { TASK_STATUS } from '../../utils/constants';
import './TaskBoard.css';

export default function TaskBoard({
  tasks,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const columns = Object.entries(TASK_STATUS);

  return (
    <div className="task-board">
      {columns.map(([status, config]) => {
        const columnTasks = tasks.filter(
          (task) => task.status === status
        );

        return (
          <section className="task-board__column" key={status}>
            <div className="task-board__column-header">
              <h3 className="task-board__column-title">
                {config.label}
              </h3>

              <span className="task-board__count">
                {columnTasks.length}
              </span>
            </div>

            <div className="task-board__list">
              {columnTasks.length === 0 ? (
                <p className="task-board__empty">No tasks</p>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onStatusChange={onStatusChange}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
