import mongoose from 'mongoose';
import { TASK_STATUSES, PRIORITIES } from '../utils/constants.js';

const taskSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'Project is required'],
    },
    // Also stored on the task so "is this mine?" and the dashboard counts need no lookup
    // through the project. The controller must set it to the project's owner.
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Owner is required'],
    },
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      maxlength: [200, 'Task title must be at most 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description must be at most 1000 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: { values: TASK_STATUSES, message: '{VALUE} is not a valid status' },
      default: 'todo',
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: '{VALUE} is not a valid priority' },
      default: 'medium',
    },
    dueDate: Date,
  },
  { timestamps: true }
);

// Board and progress bar: the tasks of one project, grouped by status.
taskSchema.index({ project: 1, status: 1 });
// Dashboard: a user's tasks counted by status.
taskSchema.index({ owner: 1, status: 1 });

export default mongoose.model('Task', taskSchema);
