
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { PROJECT_STATUS, PRIORITY, toOptions } from '../../utils/constants';

const statusOptions = toOptions(PROJECT_STATUS);
const priorityOptions = toOptions(PRIORITY);

export default function ProjectFormModal({ isOpen, onClose, project }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Saving to the API is added in Phase 6.
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={project ? 'Edit project' : 'New project'}>
      <form className="form" onSubmit={handleSubmit}>
        <Input label="Project name" name="name" defaultValue={project?.name} required />
        <Input as="textarea" label="Description" name="description" defaultValue={project?.description} />
        <div className="form__row">
          <Input label="Start date" type="date" name="startDate" defaultValue={project?.startDate} />
          <Input label="Due date" type="date" name="dueDate" defaultValue={project?.dueDate} />
        </div>
        <div className="form__row">
          <Input as="select" label="Status" name="status" options={statusOptions} defaultValue={project?.status ?? 'planning'} />
          <Input as="select" label="Priority" name="priority" options={priorityOptions} defaultValue={project?.priority ?? 'medium'} />
        </div>
        <div className="form__actions">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">{project ? 'Save changes' : 'Create project'}</Button>
        </div>
      </form>
    </Modal>
  );
}
