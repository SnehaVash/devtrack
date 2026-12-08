# DevTrack

A full-stack project management application built with the MERN stack. DevTrack helps teams organize projects, manage tasks, collaborate through a shared workspace, and track progress through a real-time dashboard powered by database data.

## Features

### Authentication
- User registration and login
- JWT-based authentication and protected routes
- Persistent login sessions
- Forgot password and password reset
- Secure password hashing with bcryptjs

### Project Management
- Create, view, edit, and delete projects
- Set project descriptions, start dates, due dates, status, and priority
- Search and filter projects
- View individual project details

### Task Management
- Create, edit, and delete tasks within projects
- Organize tasks into To Do, In Progress, and Completed columns
- Update task status and priority
- Set task due dates
- View task progress within projects

### Workspace Collaboration
- Shared **DevTrack Workspace**
- Admin and member roles
- Workspace members can access shared projects and tasks
- Workspace membership is checked through protected backend routes

### Dashboard
- Project and task statistics
- Active and completed project counts
- Pending and completed task counts
- Project progress indicators based on completed tasks

### User Interface
- Responsive layout
- Reusable React components
- Loading, error, and empty states
- Search, filters, and confirmation prompts

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router, Axios |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Validation | express-validator |
| Testing | Node.js built-in test runner |
| Deployment target | Vercel, Render, MongoDB Atlas |

## Project Structure

The application is organized into two main folders:

- `client/` — React frontend
- `server/` — Express backend and MongoDB integration

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/SnehaVash/devtrack.git
cd devtrack
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory using the provided `.env.example` as a reference. Add your MongoDB connection string, JWT secret, and other required configuration values.

### 3. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file in the `client/` directory using its `.env.example` file as a reference. Configure the backend API URL.

### 4. Start the backend

From the `server/` directory:

```bash
npm run dev
```

### 5. Start the frontend

From the `client/` directory:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Environment Variables

The application uses environment variables for configuration.

- **Backend:** MongoDB connection, JWT authentication, client URL, and server configuration.
- **Frontend:** Backend API URL through `VITE_API_URL`.

Refer to the `.env.example` files in the respective folders for the required variable names and formats.

**Important:** Never commit `.env` files, database credentials, API keys, or JWT secrets.

## API Overview

The backend provides REST API endpoints for:

| Resource | Purpose |
|---|---|
| `/api/health` | API and database health |
| `/api/auth` | Registration, login, current user, password reset |
| `/api/projects` | Project management |
| `/api/projects/:projectId/tasks` | Task management |
| `/api/dashboard` | Dashboard statistics |
| `/api/workspace` | Workspace and member information |

## Testing

Run the backend tests from the `server/` directory:

```bash
npm test
```

The backend currently uses Node.js's built-in test runner.

Run frontend linting and production build from the `client/` directory:

```bash
npm run lint
npm run build
```

## Repository

- **GitHub Repository:** https://github.com/SnehaVash/devtrack
