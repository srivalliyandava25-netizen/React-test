import React from "react";
import TaskForm from "./TaskForm";
import Task from "./Task";

function Home({ tasks, onAddTask, onCompleteTask, onDeleteTask }) {
  return (
    <main className="home-page">
      <section className="hero-panel">
        <div>
          <span className="section-label">Task Manager</span>
          <h1>Keep your daily tasks organized</h1>
          <p>
            Add tasks, track pending items, and mark completed work with a clean
            dashboard interface.
          </p>
        </div>
      </section>
      <section className="dashboard-grid">
        <TaskForm onAddTask={onAddTask} />
        <Task
          tasks={tasks}
          onCompleteTask={onCompleteTask}
          onDeleteTask={onDeleteTask}
        />
      </section>
    </main>
  );
}

export default Home;
