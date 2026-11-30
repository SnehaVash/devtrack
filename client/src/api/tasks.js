
import api from './axios';

export async function getTasks(projectId) {
  const res = await api.get(`/projects/${projectId}/tasks`);
  return res.data.tasks;
}

export async function createTask(projectId, taskData) {
  const res = await api.post(`/projects/${projectId}/tasks`, taskData);
  return res.data.task;
}

export async function updateTask(id, taskData) {
  const res = await api.put(`/tasks/${id}`, taskData);
  return res.data.task;
}

export async function deleteTask(id) {
  const res = await api.delete(`/tasks/${id}`);
  return res.data;
}
