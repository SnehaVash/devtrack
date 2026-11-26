// TEMPORARY: placeholder data for building the UI in Phase 2.
// Delete this file when pages are connected to the API (Phases 6-8).
// Field names (_id, project, status...) mirror the planned MongoDB documents.

export const sampleProjects = [
  { _id: 'p1', name: 'Website Redesign', description: 'Refresh the marketing site with a new design system and faster pages.', startDate: '2026-10-01', dueDate: '2026-12-20', status: 'active', priority: 'high' },
  { _id: 'p2', name: 'Mobile App MVP', description: 'Ship the first version of the customer mobile app.', startDate: '2026-11-01', dueDate: '2027-02-15', status: 'planning', priority: 'medium' },
  { _id: 'p3', name: 'API Migration', description: 'Move legacy endpoints to the new REST architecture.', startDate: '2026-08-15', dueDate: '2026-11-10', status: 'completed', priority: 'high' },
  { _id: 'p4', name: 'Internal Analytics', description: 'Build reporting dashboards for the operations team.', startDate: '2026-09-01', dueDate: '2027-01-31', status: 'on-hold', priority: 'low' },
];

export const sampleTasks = [
  { _id: 't1', project: 'p1', title: 'Audit existing pages', description: 'List every page and note what to keep.', status: 'completed', priority: 'medium', dueDate: '2026-10-15' },
  { _id: 't2', project: 'p1', title: 'Design new homepage', description: 'Hero, features and pricing sections.', status: 'in-progress', priority: 'high', dueDate: '2026-12-05' },
  { _id: 't3', project: 'p1', title: 'Build component library', description: 'Buttons, forms and cards.', status: 'in-progress', priority: 'medium', dueDate: '2026-12-12' },
  { _id: 't4', project: 'p1', title: 'Write pricing page content', description: '', status: 'todo', priority: 'low', dueDate: '2026-12-18' },
  { _id: 't5', project: 'p1', title: 'Set up analytics tracking', description: 'Page views and signup events.', status: 'todo', priority: 'medium', dueDate: '2026-11-20' },
  { _id: 't6', project: 'p1', title: 'QA on mobile devices', description: 'Test on iOS and Android browsers.', status: 'todo', priority: 'high', dueDate: '2026-12-19' },

  { _id: 't7', project: 'p2', title: 'Define app scope', description: 'Agree the MVP feature list.', status: 'completed', priority: 'high', dueDate: '2026-11-15' },
  { _id: 't8', project: 'p2', title: 'Create wireframes', description: 'Core screens and navigation.', status: 'in-progress', priority: 'medium', dueDate: '2026-12-01' },
  { _id: 't9', project: 'p2', title: 'Choose navigation pattern', description: '', status: 'todo', priority: 'low', dueDate: '' },

  { _id: 't10', project: 'p3', title: 'Inventory legacy endpoints', description: '', status: 'completed', priority: 'medium', dueDate: '2026-09-10' },
  { _id: 't11', project: 'p3', title: 'Migrate auth endpoints', description: '', status: 'completed', priority: 'high', dueDate: '2026-10-05' },
  { _id: 't12', project: 'p3', title: 'Decommission old server', description: '', status: 'completed', priority: 'low', dueDate: '2026-11-08' },

  { _id: 't13', project: 'p4', title: 'Gather requirements', description: 'Interview the operations team.', status: 'todo', priority: 'medium', dueDate: '2027-01-10' },
];