# Simple To-Do List App

This is a simple To-Do List application built using the MERN stack (MongoDB, Express, React, Node.js).

## Project Structure

- **Backend:** Located in the `beckend` folder.
- **Frontend:** Located in the `frontend/task` folder.

## Prerequisites

Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/) (The app currently uses a cloud MongoDB instance, but having it installed is good practice).

## Setup Instructions

### 1. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd beckend
npm install
```

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend/task
npm install
```

## Running the Application

### 1. Start the Backend server

In the backend terminal, run:

```bash
node app.js
```

The backend server will start on **http://localhost:3000**.

### 2. Start the Frontend application

In the frontend terminal, run:

```bash
npm start
```

The frontend application will start. By default, React runs on port 3000. Since the backend is already running on port 3000, you will likely be prompted to run the frontend on a different port (e.g., 3001). Type `y` and press Enter to accept.

The application should then open in your browser at **http://localhost:3001** (or whichever port was selected).

## Features

- Create new tasks with title, description, status, and image.
- View a list of tasks.
- Filter tasks by status (Complete/Pending).
- Delete tasks.
- Update tasks.
