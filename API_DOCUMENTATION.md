# DevTrack: API Documentation

> Planned endpoints. Each entry gets full request and response details as it is implemented and tested.

**Base URL (local):** `http://localhost:5000/api`

**Auth:** Protected endpoints require the header `Authorization: Bearer <token>`.

## Health

| Method | Endpoint | Auth | Description | Status |
|---|---|---|---|---|
| GET | `/health` | No | Check API and database connection status | Implemented |

**Successful response (200):**

```json
{
  "status": "ok",
  "database": "connected"
}
```

## Auth

| Method | Endpoint | Auth | Description | Status |
|---|---|---|---|---|
| POST | `/auth/register` | No | Create an account | Planned |
| POST | `/auth/login` | No | Log in and receive a JWT | Planned |
| GET | `/auth/me` | Yes | Get the current user | Planned |

## Projects

| Method | Endpoint | Auth | Description | Status |
|---|---|---|---|---|
| GET | `/projects` | Yes | List the user's projects (supports filters) | Planned |
| POST | `/projects` | Yes | Create a project | Planned |
| GET | `/projects/:id` | Yes | Get one project | Planned |
| PUT | `/projects/:id` | Yes | Update a project | Planned |
| DELETE | `/projects/:id` | Yes | Delete a project and its tasks | Planned |

## Tasks

| Method | Endpoint | Auth | Description | Status |
|---|---|---|---|---|
| GET | `/projects/:projectId/tasks` | Yes | List tasks in a project | Planned |
| POST | `/projects/:projectId/tasks` | Yes | Create a task | Planned |
| PUT | `/tasks/:id` | Yes | Update a task | Planned |
| PATCH | `/tasks/:id/status` | Yes | Update task status | Planned |
| DELETE | `/tasks/:id` | Yes | Delete a task | Planned |

## Dashboard

| Method | Endpoint | Auth | Description | Status |
|---|---|---|---|---|
| GET | `/dashboard/stats` | Yes | Aggregated project and task statistics | Planned |

## Error Format

All errors return a JSON response with this general shape:

```json
{
  "success": false,
  "message": "Description of the error"
}
```

Validation errors also include an `errors` array containing field-level details:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Enter a valid email"
    }
  ]
}
```

In development mode, a `stack` field is also included. It is never sent in production.

| Status | Meaning |
|---|---|
| 400 | Invalid input, validation failure or malformed JSON |
| 401 | Not authenticated (added in Phase 5) |
| 404 | Resource or route not found |
| 409 | Conflict, such as a duplicate email |
| 500 | Unexpected server error |
