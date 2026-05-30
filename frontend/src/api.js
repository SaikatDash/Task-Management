const API_BASE_URL = "http://localhost:8000";

// Login API
export const loginUser = async (userID, userpwd) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userID, userpwd }),
  });
  return response.json();
};

// Get all tasks
export const getTasks = async (token) => {
  const response = await fetch(`${API_BASE_URL}/tasks/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
};

// Get single task
export const getTask = async (taskId, token) => {
  const response = await fetch(`${API_BASE_URL}/task/${taskId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
};

// Create task
export const createTask = async (task, token) => {
  const response = await fetch(`${API_BASE_URL}/tasks/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });
  return response.json();
};

// Update task
export const updateTask = async (taskId, task, token) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });
  return response.json();
};

// Delete task
export const deleteTask = async (taskId, token) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
};

// Register user
export const registerUser = async (userCode, username, userID, userpwd) => {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userCode, username, userID, userpwd }),
  });
  return response.json();
};
