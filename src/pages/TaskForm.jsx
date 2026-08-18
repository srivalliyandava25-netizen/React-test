import React, { useState } from "react";

const initialForm = {
  title: "",
  category: "Study",
  priority: "High",
  status: "Pending",
};

function TaskForm({ onAddTask }) {
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      return;
    }

    onAddTask(formData);
    setFormData(initialForm);
  };

  return (
    <section className="panel new-task-panel">
      <div className="panel-header">
        <span className="section-label">Add New Task</span>
        <h2>Create task</h2>
      </div>
      <form className="task-form" onSubmit={handleSubmit}>
        <label>
          Task Title
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Study React components"
          />
        </label>

        <label>
          Category
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Study">Study</option>
            <option value="Coding">Coding</option>
            <option value="Personal">Personal</option>
            <option value="Health">Health</option>
          </select>
        </label>

        <label>
          Priority
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </label>

        <div className="status-row">
          <span>Status</span>
          <strong>{formData.status}</strong>
        </div>

        <button className="primary-button" type="submit">
          Create Task
        </button>
      </form>
    </section>
  );
}

export default TaskForm;
