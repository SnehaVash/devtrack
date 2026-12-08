
import api from './axios';

// Get all projects, with optional search and filters
export async function getProjects(params = {}) {
  const res = await api.get('/projects', { params });
  return res.data.projects;
}

// Get one project by its ID
export async function getProject(id) {
  const res = await api.get(`/projects/${id}`);
  return res.data.project;
}

// Create a new project
export async function createProject(projectData) {
  const res = await api.post('/projects', projectData);
  return res.data.project;
}

// Update an existing project
export async function updateProject(id, projectData) {
  const res = await api.put(`/projects/${id}`, projectData);
  return res.data.project;
}

// Delete a project
export async function deleteProject(id) {
  const res = await api.delete(`/projects/${id}`);
  return res.data;
}
