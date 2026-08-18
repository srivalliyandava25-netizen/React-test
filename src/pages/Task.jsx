import React from "react";
import TaskCard from "../components/TaskCard";

function Task({ tasks, onCompleteTask, onDeleteTask }) {
  return (
    <section className="panel task-panel">
      <div className="panel-header">
        <div>
          <span className="section-label">Task Dashboard</span>
          <h2>All tasks</h2>
        </div>
        <div className="summary-badge">{tasks.length} tasks listed</div>
      </div>

      {tasks.length === 0 ? (
        <p className="empty-state">No tasks available yet.</p>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onCompleteTask={onCompleteTask}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Task;
