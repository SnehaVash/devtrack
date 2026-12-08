
import mongoose from 'mongoose';
import { PROJECT_STATUSES, PRIORITIES } from '../utils/constants.js';

const projectSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Owner is required'],
    },
    workspace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workspace',
      required: [true, 'Workspace is required'],
    },
    name: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
      maxlength: [100, 'Project name must be at most 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description must be at most 1000 characters'],
      default: '',
    },
    startDate: Date,
    dueDate: Date,
    status: {
      type: String,
      enum: { values: PROJECT_STATUSES, message: '{VALUE} is not a valid status' },
      default: 'planning',
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: '{VALUE} is not a valid priority' },
      default: 'medium',
    },
  },
  { timestamps: true }
);

// Checked on every save, so moving only the start date past the due date is caught too.
projectSchema.pre('validate', function () {
  if (this.startDate && this.dueDate && this.dueDate < this.startDate) {
    this.invalidate('dueDate', 'Due date cannot be before the start date');
  }
});

// Every project list is "this user's projects, newest first".
projectSchema.index({ owner: 1, createdAt: -1 });

export default mongoose.model('Project', projectSchema);
