// Import the Express framework for building the server
const express = require('express');
const bodyParser = require('body-parser');

// Import the CORS package to enable Cross-Origin Resource Sharing
const cors = require('cors');

// Create an Express application instance
const app = express();

// Set the port for the server to listen on, using an environment variable if available, or defaulting to 5000
const PORT = process.env.PORT || 5000;

// Use the CORS middleware to enable cross-origin requests from any origin
app.use(cors());


// Optional: Restrict allowed origins and methods for more control
// app.use(cors({
//   origin: 'http://localhost:3000', // Allow requests only from the React app running on localhost:3000
//   methods: ['GET', 'POST'],        // Allow only GET and POST requests
// }));

let tasks = [
  {
    "id": 1,
    "title": "Buy Groceries",
    "completed": false
  },
  {
    "id": 2,
    "title": "Clean Kitchen",
    "completed": false
  },
  {
    "id": 3,
    "title": "Walk the dog",
    "completed": false
  }
];

app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  }),
);

// Use the JSON middleware to automatically parse incoming JSON requests
app.use(express.json());

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
    try {
      const newTask = {
        "id": (tasks.length + 1).toString(),
        "title": `New Task`,
        "completed": false
      }
      tasks.push(newTask);
      // you can do res.status().json()
      res.json(tasks);
    } catch (e) {
      res.sendStatus(500);
    }
});

app.patch("/api/tasks/", (req, res) => {
  const reqId = Number(req.query.id);
  let taskFound = false;
  // use tasks.find instead
  tasks.forEach((task) => {
    if (task.id === reqId) {
      task.completed = !task.completed;
      taskFound = true;
      res.json(tasks);
    }
  });

  if (!taskFound) {
    res.sendStatus(404);
  }
});

// Start the server and listen on the specified port
app.listen(PORT, () => {
    // Log a message to indicate the server is running
    console.log(`Server running on port ${PORT}`);
});
