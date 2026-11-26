# DevTrack: Project Structure

> Planned structure. This file is updated as folders are created.

```
devtrack/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── api/            # Axios instance and API helper functions
│       ├── components/
│       │   ├── ui/         # Reusable primitives: Button, Input, Modal, Badge, Card, ProgressBar
│       │   ├── layout/     # Sidebar, Topbar, AppLayout
│       │   ├── projects/   # Project-specific components
│       │   └── tasks/      # Task board, task card, task form
│       ├── context/        # AuthContext (user and token state)
│       ├── pages/          # Dashboard, Login, Register, Projects, ProjectDetails
│       ├── routes/         # ProtectedRoute
│       ├── styles/         # tokens.css (design tokens), global.css
│       ├── App.jsx         # Route definitions
│       └── main.jsx        # Entry point
├── server/                 # Express backend
│   └── src/
│       ├── config/         # Database connection and environment config
│       ├── models/         # User, Project, Task (Mongoose schemas)
│       ├── controllers/    # Business logic for each resource
│       ├── routes/         # URL to controller mapping
│       ├── middleware/     # auth (JWT), validate, errorHandler
│       ├── utils/          # Small helpers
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

## Backend Request Flow
Request → CORS/JSON middleware → Route → auth middleware → validation middleware → Controller → Model → Response (errors go to the error handler).
