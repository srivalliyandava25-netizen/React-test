import React from "react";
import TaskCard from "../components/TaskCard";

function Task({ tasks, onCompleteTask, onDeleteTask }) {
  return (
    <div>
      <h3>Task Dashboard</h3>

      {tasks.length === 0 ? (
        <p>No Tasks Available</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onCompleteTask={onCompleteTask}
            onDeleteTask={onDeleteTask}
          />
        ))
      )}
    </div>
  );
}

export default Task;
