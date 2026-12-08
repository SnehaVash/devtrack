
import { useState } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { createTask, updateTask } from '../../api/tasks';
import { TASK_STATUS, PRIORITY, toOptions } from '../../utils/constants';
import { parseApiError } from '../../utils/helpers';

const statusOptions = toOptions(TASK_STATUS);
const priorityOptions = toOptions(PRIORITY);

export default function TaskFormModal({
  isOpen,
  onClose,
  projectId,
  task,
  onSuccess,
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const taskData = {
      title: formData.get('title'),
      description: formData.get('description'),
      status: formData.get('status'),
      priority: formData.get('priority'),
      dueDate: formData.get('dueDate') || null,
    };

    setSubmitting(true);
    setError('');

    try {
      if (task) {
        await updateTask(task._id, taskData);
      } else {
        await createTask(projectId, taskData);
      }

      await onSuccess();
      onClose();
    } catch (err) {
      setError(parseApiError(err).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={task ? 'Edit task' : 'Add task'}
    >
      <form className="form" onSubmit={handleSubmit}>
        <Input
          label="Title"
          name="title"
          defaultValue={task?.title ?? ''}
          required
        />

        <Input
          as="textarea"
          label="Description"
          name="description"
          defaultValue={task?.description ?? ''}
        />

        <div className="form__row">
          <Input
            as="select"
            label="Status"
            name="status"
            options={statusOptions}
            defaultValue={task?.status ?? 'todo'}
          />

          <Input
            as="select"
            label="Priority"
            name="priority"
            options={priorityOptions}
            defaultValue={task?.priority ?? 'medium'}
          />
        </div>

        <Input
          label="Due date"
          type="date"
          name="dueDate"
          defaultValue={task?.dueDate?.slice(0, 10) ?? ''}
        />

        {error && <p className="form__error">{error}</p>}

        <div className="form__actions">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </Button>

          <Button type="submit" disabled={submitting}>
            {submitting
              ? 'Saving...'
              : task
                ? 'Save changes'
                : 'Add task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
