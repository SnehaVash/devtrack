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

## Backend Request Flow
Request → CORS/JSON middleware → Route → auth middleware → validation middleware → Controller → Model → Response (errors go to the error handler).
