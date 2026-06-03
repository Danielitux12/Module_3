# Project Management SPA

A Single Page Application (SPA) built with Vanilla JavaScript, Vite, Tailwind CSS, and JSON Server.

The application implements a role-based authentication system where users can access different dashboards depending on their role:

- Manager: Full project management (Create, Read, Update, Delete).
- Collaborator: View assigned projects and update their status.

---

## Features

### Authentication

- Login with email and password.
- Session persistence using Local Storage.
- Role-based access control.
- Automatic redirection based on authentication state.

### Manager Dashboard

Managers can:

- View all projects.
- Create new projects.
- Edit project information.
- Update project status.
- Delete projects.

### Collaborator Dashboard

Collaborators can:

- View assigned projects.
- Update project progress status.
- Logout from the application.

### Routing

- Client-side routing using the History API.
- Protected routes.
- 404 page handling.
- Programmatic navigation.

---

## Technologies

### Frontend

- Vanilla JavaScript (ES Modules)
- Vite
- Tailwind CSS

### Backend

- JSON Server

### Browser APIs

- Fetch API
- Local Storage
- History API

---

## Project Structure

```text
PERFORMANCE_TEST/
│
├── backend/
│   └── db.json
│
├── frontend/
│   ├── src/
│   │
│   ├── components/
│   │   ├── router/
│   │   │   └── router.js
│   │   │
│   │   ├── services/
│   │   │   └── authService.js
│   │   │
│   │   ├── store/
│   │   │   └── authStore.js
│   │   │
│   │   ├── utils/
│   │
│   ├── views/
│   │   ├── loginPage.js
│   │   ├── managerPage.js
│   │   └── collaboratorPage.js
│   │
│   ├── app.js
│   ├── style.css
│   └── index.html
│
├── package.json
└── README.md