# MERN Notes App

A full-stack Notes application built with MongoDB, Express, React, and Node.js.

## Features

- Create, read, update, and delete notes
- Tag notes by category (personal, work, ideas, other)
- Error handling on both frontend and backend
- Clean separation: routes → controllers → models

## Project Structure

```
mern-app/
├── backend/
│   ├── controllers/   # Business logic
│   ├── middleware/    # Error handler
│   ├── models/        # Mongoose schemas
│   ├── routes/        # Express routers
│   ├── .env.example
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/  # NoteForm, NoteCard
    │   ├── services/    # Axios API calls
    │   ├── App.jsx
    │   └── main.jsx
    └── vite.config.js
```

## Prerequisites

- Node.js v18+
- MongoDB running locally (or a MongoDB Atlas URI)

## Setup

### Backend

```bash
cd backend
cp .env.example .env         # Set your MONGO_URI
npm install
npm run dev                  # Runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev                  # Runs on http://localhost:5173
```

## API Endpoints

| Method | Endpoint        | Description      |
|--------|-----------------|------------------|
| GET    | /api/notes      | Get all notes    |
| GET    | /api/notes/:id  | Get single note  |
| POST   | /api/notes      | Create a note    |
| PUT    | /api/notes/:id  | Update a note    |
| DELETE | /api/notes/:id  | Delete a note    |
| GET    | /api/health     | Health check     |

## Tech Stack

- **MongoDB** + **Mongoose** — database and ODM
- **Express** — REST API
- **React 18** + **Vite** — frontend
- **Axios** — HTTP client
