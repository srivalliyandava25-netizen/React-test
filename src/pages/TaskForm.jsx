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
    <div>
      <h2>Add new task</h2>
      <form onSubmit={handleSubmit}>
        <p>Task Title</p>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="eg. Study React component"
        />

        <p>Category</p>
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

        <p>Priority</p>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <p>Status</p>
        <input type="text" value={formData.status} readOnly />
        <br />
        <button type="submit">Create Task</button>
      </form>
    </div>
  );
}

export default TaskForm;
