import React from "react";

function TaskCard({ task, onCompleteTask, onDeleteTask }) {
  const isCompleted = task.status === "Completed";

  return (
    <div>
      <p>Title: {task.title}</p>
      <p>Category: {task.category}</p>
      <p>Priority: {task.priority}</p>
      <p>Status: {task.status}</p>
      <button onClick={() => onCompleteTask(task.id)} disabled={isCompleted}>
        {isCompleted ? "Completed" : "Complete"}
      </button>
      <button onClick={() => onDeleteTask(task.id)}>Delete</button>
    </div>
  );
}

export default TaskCard;
