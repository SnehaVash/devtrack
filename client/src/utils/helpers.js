
export function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

// A task is overdue once its due date has fully passed and it is not completed.
export function isOverdue(dueDate, status) {
  if (!dueDate || status === 'completed') return false;
  const endOfDay = new Date(dueDate);
  endOfDay.setUTCHours(23, 59, 59, 999);
  return endOfDay < new Date();
}

// Progress is derived from task counts, never stored.
export function calculateProgress(tasks) {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter((task) => task.status === 'completed').length;
  return Math.round((completed / tasks.length) * 100);
}

// Reads our API's error format: { message, errors: [{ field, message }] }
export function parseApiError(error) {
  const data = error.response?.data;

  if (!data) {
    return {
      message: 'Cannot reach the server. Please try again.',
      fieldErrors: {},
    };
  }

  const fieldErrors = {};

  (data.errors || []).forEach((item) => {
    fieldErrors[item.field] = item.message;
  });

  return { message: data.message, fieldErrors };
}
