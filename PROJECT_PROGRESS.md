# DevTrack: Progress Tracker

## Current Stage
Phase 3 (Backend Development) complete, on branch `feat/backend-api`. Next: Phase 4 (Database Models)

## Phases

- [x] Phase 1: Planning and architecture
- [x] Phase 2: Frontend setup and UI (Vite scaffold, design tokens, routing, layout, reusable components and all page interfaces; runs on temporary sample data)
- [x] Phase 3: Backend development (environment configuration, MongoDB connection, centralized error handling, API route structure and reusable request validation middleware)
- [ ] Phase 4: Database models
- [ ] Phase 5: Authentication
- [ ] Phase 6: Project management
- [ ] Phase 7: Task management
- [ ] Phase 8: Dashboard and analytics
- [ ] Phase 9: Testing and QA
- [ ] Phase 10: Deployment

## Completed Features
- GitHub repository, `.gitignore` and planning documents
- React + Vite client scaffold with Axios instance (`VITE_API_URL`)
- Express server scaffold (ES Modules, CORS, JSON parsing, 404 and error handlers)
- MongoDB Atlas connection
- `GET /api/health` endpoint, verified end to end from the client
- Design tokens, global styles, React Router setup and responsive app layout (sidebar and topbar)
- Reusable UI components: Button, Input (input, textarea, select), Card, Badge, Modal, ProgressBar
- Page interfaces: Login, Register, Dashboard, Projects (search and filters), Project Details with a task board
- Project and task form modals (interface only, nothing is saved yet)
- Central API router with health route and controller (`GET /api/health`)
- Reusable request validation middleware using express-validator
- AppError utility supporting field-level validation details
- Centralized error handling for validation, malformed JSON, 404 and unexpected errors
- Verified API routing, validation responses, error handling and MongoDB health endpoint

## Pending Features
All data-driven MVP features: API integration, authentication, persistence, real dashboard statistics, task and project deletion, task list view toggle. See PROJECT_REQUIREMENTS.md.

**Temporary code to remove:** `client/src/data/sampleData.js` and the local state in the page components exist only to build the UI. They are replaced by API calls in Phases 6 to 8.

## Known Bugs
None.

## Git Workflow
- `main` is the stable baseline. It is NOT updated after every module.
- Work happens on feature-based branches for meaningful modules (e.g. `feat/project-setup`, `feat/authentication`), not for individual small tasks
- Each feature branch holds multiple related tasks and meaningful commits
- Branches are pushed to GitHub regularly
- Final integration into `main` happens after the major development work is complete and tested
- Conventional commit messages

## Git Commits
| Branch | Commit message |
|---|---|
| `main` | chore: initialize repository |
| `docs/project-planning` | docs: add planning documents |
| `feat/project-setup` | chore: scaffold React client with Vite |
| `feat/project-setup` | chore: scaffold Express server with MongoDB connection |
| `feat/frontend-ui` | feat: add design tokens and global styles |
| `feat/frontend-ui` | feat: add app layout with sidebar and topbar |
| `feat/frontend-ui` | feat: add routing and page shells |
| `feat/frontend-ui` | docs: update progress and structure documentation |
| `feat/frontend-ui` | feat: extend design tokens and add shared form and layout styles |
| `feat/frontend-ui` | chore: add UI helpers and temporary sample data |
| `feat/frontend-ui` | feat: add Button and Input components |
| `feat/frontend-ui` | feat: add Card, Badge and ProgressBar components |
| `feat/frontend-ui` | feat: add Modal component |
| `feat/frontend-ui` | feat: build login and register page interfaces |
| `feat/frontend-ui` | feat: build projects page interface |
| `feat/frontend-ui` | feat: build project details page and task board |
| `feat/frontend-ui` | feat: build dashboard page interface |
| `feat/frontend-ui` | docs: update documentation for milestone 2.2 |
| `feat/backend-api` | feat: add central API router and health controller |
| `feat/backend-api` | feat: add reusable request validation middleware |

## Next Task
Phase 4: create Mongoose models for User, Project and Task. Then Phase 5: implement authentication using JWT and protected routes.