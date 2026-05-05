# EtharaFullStack

# Ultimate Team Task Manager

A full-stack web application designed for teams to efficiently manage projects and tasks. Built with a modern tech stack featuring a React frontend and an Express/Node.js backend with MongoDB.

## Features

- **Authentication & Authorization**: Secure JWT-based authentication with role-based access control.
- **Project Management**: Create, view, and manage team projects.
- **Task Management**: Assign tasks to projects, track statuses (Pending/Done), and manage deadlines.
- **Interactive Dashboard**: Overview of total, completed, and pending tasks via dedicated API endpoints.
- **Responsive UI**: Modern, fast interface built with React, Vite, and Tailwind CSS v4.
- **Secure Backend**: Express REST API backed by MongoDB.

## Tech Stack

**Frontend:**
- React 18 (Vite)
- React Router v6
- Tailwind CSS v4
- Axios

**Backend:**
- Node.js & Express.js
- MongoDB (Mongoose)
- JSON Web Tokens (JWT)
- CORS & dotenv

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB connection string (local or MongoDB Atlas)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables by creating a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the backend server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run start
   ```

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate a user
- `GET /api/dashboard` - Get task statistics (total, completed, pending)
- `/api/projects` - CRUD operations for projects
- `/api/tasks` - CRUD operations for tasks

## Deployment

The project is ready to be deployed to platforms like Railway or Vercel.
1. Push your repository to GitHub.
2. Import the project into your hosting platform.
3. Configure the required environment variables (`MONGO_URI`, `JWT_SECRET`, etc.).
