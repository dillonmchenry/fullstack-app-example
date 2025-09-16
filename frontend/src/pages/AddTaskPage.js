// Import React and hooks for managing state and side effects
import React, { useState, useEffect } from 'react';
import { useCallback } from 'react';

function AddTaskPage() {
  const [newName, setNewName] = useState("");

  function handleNameChange(e) {
    setNewName(e.target.value);
  }

  const addTask = (e) => {
    e.preventDefault();
    const taskName = newName;
    console.log(taskName);

    fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      mode: "cors",
      body: JSON.stringify({ title: newName })
    }).then((res) => res.json())
      .then((data) => {
        //setTasks(data);
      })
  }

  // Render the UI
  return (
    <div className="App">
      <form onSubmit={addTask}>
        <h2>Add a task</h2>
        <input onChange={handleNameChange} value={ newName } type="text"></input>
        <span><button type="submit">+ Add Task</button></span>
      </form>
    </div>
  );
}

export default AddTaskPage;