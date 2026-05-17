const express = require("express");

const app = express();
const port = 3000;

// This lets Express read JSON and form data from POST requests.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple log middleware so I can see each request in the terminal.
app.use((req, res, next) => {
  console.log("Request URL:", req.url);
  console.log("Request Method:", req.method);
  next();
});

// Course data for the mini API.
const courses = [
  { id: "WD101", title: "Web Development", year: 2026 },
  { id: "DB202", title: "Databases", year: 2026 },
];

app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to Express!</h1>
    <p>This is my Lab 9 Node.js and Express project.</p>

    <h2>GET routes</h2>
    <ul>
      <li><a href="/about">/about</a> - text response</li>
      <li><a href="/api/course">/api/course</a> - one course as JSON</li>
      <li><a href="/courses">/courses</a> - all courses as JSON</li>
      <li><a href="/courses/WD101">/courses/WD101</a> - one course by id</li>
    </ul>

    <h2>POST /submit</h2>
    <form action="/submit" method="post">
      <input name="name" placeholder="Name" />
      <input name="message" placeholder="Message" />
      <button type="submit">Submit</button>
    </form>

    <h2>POST /courses</h2>
    <form action="/courses" method="post">
      <input name="id" placeholder="Course ID" />
      <input name="title" placeholder="Course title" />
      <input name="year" placeholder="Year" />
      <button type="submit">Add course</button>
    </form>
  `);
});

app.get("/about", (req, res) => {
  res.send("About Page");
});

app.get("/api/course", (req, res) => {
  res.json({
    id: "WD101",
    title: "Web Development",
    lecturer: "Dr Smith",
    year: 2026,
  });
});

app.post("/submit", (req, res) => {
  res.json({
    message: "Data received",
    data: req.body,
  });
});

app.get("/courses", (req, res) => {
  res.json(courses);
});

app.get("/courses/:id", (req, res) => {
  const course = courses.find((item) => item.id === req.params.id);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  res.json(course);
});

app.post("/courses", (req, res) => {
  const { id, title, year } = req.body;

  if (!id || !title || !year) {
    return res.status(400).json({
      message: "Please send id, title, and year",
    });
  }

  const newCourse = {
    id,
    title,
    year,
  };

  courses.push(newCourse);

  res.status(201).json({
    message: "Course added",
    course: newCourse,
  });
});

app.listen(port, () => {
  console.log(`Express app running on http://localhost:${port}`);
});
