# DevTrack: Project Structure

> Planned structure. This file is updated as folders are created.

```
devtrack/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── api/            # Axios instance and API helper functions
│       ├── components/
│       │   ├── ui/         # Reusable primitives: Button, Input, Modal, Badge, Card, ProgressBar
│       │   ├── layout/     # Sidebar, Topbar, AppLayout, AuthLayout
│       │   ├── projects/   # ProjectCard, ProjectFormModal
│       │   └── tasks/      # TaskBoard, TaskCard, TaskFormModal
│       ├── context/        # AuthContext (user and token state)
│       ├── data/           # TEMPORARY sample data (removed when API integration lands)
│       ├── utils/          # constants.js (status/priority labels) and helpers.js (dates, progress)
│       ├── pages/          # Dashboard, Login, Register, Projects, ProjectDetails
│       ├── routes/         # ProtectedRoute
│       ├── styles/         # tokens.css (design tokens), global.css
│       ├── App.jsx         # Route definitions
│       └── main.jsx        # Entry point
├── server/                 # Express backend
│   └── src/
│       ├── config/         # Database connection and environment config
│       ├── models/         # User, Project, Task (Mongoose schemas)
│       ├── controllers/    # Health controller; resource controllers added later
│       ├── routes/         # Central API router and health route
│       ├── middleware/     # Validation, 404 and centralized error handling; JWT auth added in Phase 5
│       ├── utils/          # AppError and other shared helpers
│       ├── app.js          # Express app setup
│       └── server.js       # Starts the server
├── .gitignore
├── README.md
├── PROJECT_REQUIREMENTS.md
├── PROJECT_STRUCTURE.md
├── PROJECT_PROGRESS.md
└── API_DOCUMENTATION.md

```

## Frontend Conventions

- **Design tokens** (colors, spacing, radius, type scale, layout sizes) live in `styles/tokens.css` as CSS variables. Components use the variables and never hardcode values.
- **Global styles** (reset, base typography) live in `styles/global.css`.
- **Component styles** are co-located plain CSS files (e.g. `Sidebar.jsx` and `Sidebar.css`) with BEM-style class names such as `sidebar__link--active`.
- **Routing:** `/login` and `/register` render on their own. All other pages render inside `AppLayout` through nested routes and `<Outlet />`. Route protection is added in the authentication phase.
- **UI components** in `components/ui/` are generic and know nothing about projects or tasks. Feature components (`ProjectCard`, `TaskBoard`, etc.) combine them and receive data through props, so the same components work unchanged when real API data replaces the sample data.
- **Enums** in `utils/constants.js` (project status, task status, priority) use the same values as the planned Mongoose schemas.
- **Progress** is always calculated from task counts (`calculateProgress`), never stored.

## Backend Request Flow

Current flow:

Request → CORS/JSON middleware → Route → Validation middleware (where required) → Controller → Model (when applicable) → Response

Errors are forwarded to the centralized error handler.

JWT authentication middleware will be introduced in Phase 5, after the User model is created.