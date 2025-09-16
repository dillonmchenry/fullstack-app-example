// Import React and hooks for managing state and side effects
import React, { useState, useEffect } from 'react';
import { useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter } from 'react-router-dom';
import TaskListPage from './pages/TaskListPage';
import AddTaskPage from './pages/AddTaskPage';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Task List</Link>
        <Link to="/add">Add Task</Link>
      </nav>
      <Routes>
        <Route path="/" element={<TaskListPage /> } />
        <Route path="/add" element={<AddTaskPage /> } />
      </Routes>
    </Router>
  );
}

export default App;
