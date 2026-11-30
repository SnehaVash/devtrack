
import { useState } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { createProject, updateProject } from '../../api/projects';
import { PROJECT_STATUS, PRIORITY, toOptions } from '../../utils/constants';
import { parseApiError } from '../../utils/helpers';

const statusOptions = toOptions(PROJECT_STATUS);
const priorityOptions = toOptions(PRIORITY);

export default function ProjectFormModal({
  isOpen,
  onClose,
  project,
  onSuccess,
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const projectData = {
      name: formData.get('name'),
      description: formData.get('description'),
      startDate: formData.get('startDate') || null,
      dueDate: formData.get('dueDate') || null,
      status: formData.get('status'),
      priority: formData.get('priority'),
    };

    setSubmitting(true);
    setError('');

    try {
      if (project) {
        await updateProject(project._id, projectData);
      } else {
        await createProject(projectData);
      }

      onSuccess();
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
      title={project ? 'Edit project' : 'New project'}
    >
      <form className="form" onSubmit={handleSubmit}>
        <Input
          label="Project name"
          name="name"
          defaultValue={project?.name ?? ''}
          required
        />

        <Input
          as="textarea"
          label="Description"
          name="description"
          defaultValue={project?.description ?? ''}
        />

        <div className="form__row">
          <Input
            label="Start date"
            type="date"
            name="startDate"
            defaultValue={project?.startDate?.slice(0, 10) ?? ''}
          />

          <Input
            label="Due date"
            type="date"
            name="dueDate"
            defaultValue={project?.dueDate?.slice(0, 10) ?? ''}
          />
        </div>

        <div className="form__row">
          <Input
            as="select"
            label="Status"
            name="status"
            options={statusOptions}
            defaultValue={project?.status ?? 'planning'}
          />

          <Input
            as="select"
            label="Priority"
            name="priority"
            options={priorityOptions}
            defaultValue={project?.priority ?? 'medium'}
          />
        </div>

        {error && <p className="form__error">{error}</p>}

        <div className="form__actions">
          <Button variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>

          <Button type="submit" disabled={submitting}>
            {submitting
              ? 'Saving...'
              : project
                ? 'Save changes'
                : 'Create project'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
