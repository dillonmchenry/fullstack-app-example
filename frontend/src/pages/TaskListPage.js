// Import React and hooks for managing state and side effects
import React, { useState, useEffect } from 'react';
import { useCallback } from 'react';

function TaskListPage() {
  const [tasks, setTasks] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/tasks')
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setIsLoading(false);
      });
  }, []);

  const toggleCompletion = useCallback((id) => {
    fetch(`http://localhost:5000/api/tasks/?id=${id}`, {
      method: "PATCH",
      mode: "cors"
    }).then((res) => res.json())
      .then((data) => {
        setTasks(data);
      })
  }, []);

  // Render the UI
  return (
    <div className="App">
      { isLoading ? 
        <h3>...Loading Tasks</h3> :
        <>
          <h2>Current Tasks</h2>
          { tasks.map((task) => {
            return (
              <TaskItem
                key={task.id}
                task={task}
                toggleCompletion={toggleCompletion}
              />
            )
          })}
        </>
      }
    </div>
  );
}

const TaskItem = React.memo(function TaskItem({ task, toggleCompletion }) {
  return (
    <div onClick={() => toggleCompletion(task.id)} className="task-card" key={task.id}>
      <h4 >{ task.title }</h4>
      <p>{ task.completed ? "☑️ Completed" : "❌ Not Completed" }</p>
    </div>
  )
});

export default TaskListPage;