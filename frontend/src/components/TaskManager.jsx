import React, { useState, useEffect } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../api";
import "../styles/tasks.css";

export default function TaskManager({ token, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    taskDesc: "",
    taskDate: "",
    compDate: "",
    compTime: "",
  });

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks(token);
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateTask(editingId, formData, token);
        setEditingId(null);
      } else {
        await createTask(formData, token);
      }
      setFormData({
        taskDesc: "",
        taskDate: "",
        compDate: "",
        compTime: "",
      });
      setShowForm(false);
      fetchTasks();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  const handleEdit = (task) => {
    setFormData({
      taskDesc: task.taskDesc,
      taskDate: task.taskDate,
      compDate: task.compDate,
      compTime: task.compTime,
    });
    setEditingId(task.taskID);
    setShowForm(true);
  };

  const handleDelete = async (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteTask(taskId, token);
        fetchTasks();
      } catch (error) {
        console.error("Error deleting task:", error);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      taskDesc: "",
      taskDate: "",
      compDate: "",
      compTime: "",
    });
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Task Management Dashboard</h1>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </header>

      <main className="main-content">
        <div className="button-group">
          <button
            className="add-btn"
            onClick={() => {
              setShowForm(true);
              setEditingId(null);
            }}
          >
            + Add New Task
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="form-container">
            <form onSubmit={handleSubmit} className="task-form">
              <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>

              <div className="form-group">
                <label>Task Description</label>
                <textarea
                  name="taskDesc"
                  value={formData.taskDesc}
                  onChange={handleInputChange}
                  placeholder="Enter task description"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Task Date</label>
                  <input
                    type="date"
                    name="taskDate"
                    value={formData.taskDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Completion Date</label>
                  <input
                    type="date"
                    name="compDate"
                    value={formData.compDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Completion Time</label>
                <input
                  type="time"
                  name="compTime"
                  value={formData.compTime}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-buttons">
                <button type="submit" className="save-btn">
                  {editingId ? "Update" : "Save"}
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tasks List */}
        <div className="tasks-section">
          <h2>All Tasks ({tasks.length})</h2>

          {loading ? (
            <p className="loading">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="no-tasks">No tasks found. Create one to get started!</p>
          ) : (
            <div className="tasks-grid">
              {tasks.map((task) => (
                <div key={task.taskID} className="task-card">
                  <div className="task-header">
                    <h3>{task.taskDesc}</h3>
                    <span className="task-id">#{task.taskID}</span>
                  </div>

                  <div className="task-details">
                    <p>
                      <strong>Task Date:</strong> {task.taskDate}
                    </p>
                    <p>
                      <strong>Comp. Date:</strong> {task.compDate}
                    </p>
                    <p>
                      <strong>Comp. Time:</strong> {task.compTime}
                    </p>
                  </div>

                  <div className="task-actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(task)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(task.taskID)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
