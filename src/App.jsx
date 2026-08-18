import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import TaskForm from "./pages/TaskForm";
import About from "./pages/About";
import Task from "./pages/Task";
import tasksData from "./data/db";

function App() {
  const [tasks, setTasks] = useState(tasksData);

  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [
      {
        id: Date.now(),
        ...newTask,   //newtask to newobject
      },
      ...prevTasks,  //old tasks into the new array.i  
    ]);
  };

  const handleCompleteTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: "Completed" } : task,
      ),
    );
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  return (
    <div className="app-shell">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <Home
                tasks={tasks}
                onAddTask={handleAddTask}
                onCompleteTask={handleCompleteTask}
                onDeleteTask={handleDeleteTask}
              />
            }
          />
          <Route
            path="/taskform"
            element={<TaskForm onAddTask={handleAddTask} />}
          />
          <Route path="/about" element={<About />} />
          <Route
            path="/task"
            element={
              <Task
                tasks={tasks}
                onCompleteTask={handleCompleteTask}
                onDeleteTask={handleDeleteTask}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
