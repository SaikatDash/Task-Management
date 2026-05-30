# Task Management Frontend

React + Vite frontend for the Task Management application

## Features
- User Login & Authentication
- Create, Read, Update, Delete (CRUD) Tasks
- Responsive Design
- JWT Token Authentication
- Real-time task management

## Project Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── Login.jsx          # Login component
│   │   └── TaskManager.jsx    # Task CRUD component
│   ├── styles/
│   │   ├── auth.css           # Auth styling
│   │   └── tasks.css          # Tasks styling
│   ├── api.js                 # API service
│   ├── App.jsx                # Main app component
│   ├── App.css                # Main styles
│   └── main.jsx               # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Backend Connection

Make sure your FastAPI backend is running on `http://localhost:8000`

The API base URL is configured in `src/api.js`:
```javascript
const API_BASE_URL = "http://localhost:8000";
```

## Usage

### 1. Login
- Enter your User ID and Password
- Click Login button
- JWT token is stored in localStorage

### 2. Dashboard
- View all your tasks
- Create new tasks with description, dates, and time
- Edit existing tasks
- Delete tasks
- Logout

## API Endpoints Used

- `POST /login` - User authentication
- `GET /tasks/` - Get all tasks
- `GET /task/{task_id}` - Get single task
- `POST /tasks/` - Create new task
- `PUT /tasks/{task_id}` - Update task
- `DELETE /tasks/{task_id}` - Delete task

## Key Components

### Login.jsx
Handles user authentication with email and password.

### TaskManager.jsx
Manages all CRUD operations for tasks including:
- Display all tasks in card format
- Create new tasks
- Edit existing tasks
- Delete tasks
- Real-time updates

### API Service (api.js)
Handles all HTTP requests to the backend with JWT authentication.

## Technologies Used
- React 18
- Vite
- JavaScript (ES6+)
- CSS3

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes
- Tokens are stored in localStorage
- All API calls include Authorization header with JWT token
- Responsive design for mobile and desktop
- Form validation for task creation and updates
