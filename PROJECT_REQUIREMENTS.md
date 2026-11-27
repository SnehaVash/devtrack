# DevTrack: Project Requirements

## Purpose
A project management dashboard where each user manages their own projects and tasks. It is inspired by tools like Jira and Linear, with its own clean design.

## Agreed Decisions

| Topic | Decision |
|---|---|
| Collaboration | Single-user ownership. No teams or invitations. |
| Token storage | JWT in `Authorization: Bearer` header, stored in `localStorage` |
| Task view | Three-column board (built in Phase 2). List view toggle is added in Phase 7. Drag-and-drop is a stretch goal. |
| Charts | No chart library. Progress bars and simple SVG. |
| Styling | Plain CSS with CSS variables (design tokens) |
| Validation | Mongoose validators plus `express-validator` |
| Password hashing | `bcryptjs` |
| Testing | Manual API testing plus Jest and Supertest for auth and data isolation |
| Repo layout | Monorepo with `client/` and `server/` |

## MVP Features

### Authentication
- Register, login, logout, persistent session
- Protected routes on the frontend and API
- Users can only access their own data (other users' records return 404)

### Projects
- Fields: name, description, start date, due date, status (Planning / Active / On Hold / Completed), priority (Low / Medium / High), owner, created date
- Create, list, view, edit, delete
- Search and filter by status and priority
- Deleting a project deletes its tasks

### Tasks
- Fields: title, description, status (To Do / In Progress / Completed), priority, due date, project
- Create, view, edit, delete, quick status update
- Board view on the project details page with a progress bar

### Dashboard
- Total, active and completed projects
- Total, pending and completed tasks
- Per-project progress and an overdue/upcoming list
- All values come from database aggregation

### Quality
- Form validation, loading and error states
- Responsive layout

## Out of Scope (Stretch Goals)
Teams and roles, comments, file uploads, notifications, drag-and-drop, dark mode, refresh tokens, email verification.

## Non-Functional Requirements
- Passwords are hashed and never returned by the API
- Secrets live only in environment variables
- Consistent API error format
- Readable, maintainable code with clear separation of routes, middleware, controllers and models