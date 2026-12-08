// Values match the enums in the planned Mongoose schemas.
export const PROJECT_STATUS = {
  planning: { label: 'Planning', tone: 'neutral' },
  active: { label: 'Active', tone: 'accent' },
  'on-hold': { label: 'On Hold', tone: 'warning' },
  completed: { label: 'Completed', tone: 'success' },
};

export const TASK_STATUS = {
  todo: { label: 'To Do', tone: 'neutral' },
  'in-progress': { label: 'In Progress', tone: 'accent' },
  completed: { label: 'Completed', tone: 'success' },
};

export const PRIORITY = {
  low: { label: 'Low', tone: 'neutral' },
  medium: { label: 'Medium', tone: 'warning' },
  high: { label: 'High', tone: 'danger' },
};

// Turns one of the maps above into [{ value, label }] for <select> options.
export function toOptions(map) {
  return Object.entries(map).map(([value, { label }]) => ({ value, label }));
}