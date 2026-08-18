import React from "react";

function TaskCard({ task, onCompleteTask, onDeleteTask }) {
  const isCompleted = task.status === "Completed";

  return (
    <article className={`task-card ${isCompleted ? "completed" : "pending"}`}>
      <div className="task-card-top">
        <h3>{task.title}</h3>
        <span className="task-category">{task.category}</span>
      </div>

      <div className="task-meta">
        <span className="badge priority">Priority: {task.priority}</span>
        <span className="badge status">Status: {task.status}</span>
      </div>

      <div className="task-card-actions">
        <button
          className="complete-button"
          onClick={() => onCompleteTask(task.id)}
          disabled={isCompleted}
        >
          {isCompleted ? "Completed" : "Complete"}
        </button>
        <button className="delete-button" onClick={() => onDeleteTask(task.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
