
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { TASK_STATUS, PRIORITY, toOptions } from '../../utils/constants';

const statusOptions = toOptions(TASK_STATUS);
const priorityOptions = toOptions(PRIORITY);

export default function TaskFormModal({ isOpen, onClose }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Saving to the API is added in Phase 7.
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add task">
      <form className="form" onSubmit={handleSubmit}>
        <Input label="Title" name="title" required />
        <Input as="textarea" label="Description" name="description" />

        <div className="form__row">
          <Input
            as="select"
            label="Status"
            name="status"
            options={statusOptions}
            defaultValue="todo"
          />
          <Input
            as="select"
            label="Priority"
            name="priority"
            options={priorityOptions}
            defaultValue="medium"
          />
        </div>

        <Input label="Due date" type="date" name="dueDate" />

        <div className="form__actions">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Add task</Button>
        </div>
      </form>
    </Modal>
  );
}
