const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let users = [];
let students = [
  { id: 1, name: "Amaan", branch: "CSE", age: 21 },
  { id: 2, name: "Rahul", branch: "IT", age: 22 },
  { id: 3, name: "Amit", branch: "CSE", age: 20 }
];

let userId = 1;
let studentId = 4;

function addCreatedOn(req, res, next) {
  req.body.created_on = new Date();
  next();
}

app.get("/", (req, res) => {
  res.render("home", { users });
});

app.get("/add-user", (req, res) => {
  res.render("addUser");
});

app.post("/users", addCreatedOn, (req, res) => {
  const { username, password, firstName, lastName, created_on } = req.body;

  const user = {
    id: userId++,
    username,
    password,
    firstName,
    lastName,
    created_on
  };

  users.push(user);

  res.redirect("/");
});

app.post("/delete-user/:id", (req, res) => {
  const id = parseInt(req.params.id);

  users = users.filter(u => u.id !== id);

  res.redirect("/");
});

app.get("/search", (req, res) => {
  const name = req.query.name?.toLowerCase() || "";

  const result = users.filter(u =>
    u.username.toLowerCase().startsWith(name)
  );

  res.json(result);
});

app.get("/students", (req, res) => {
  const branch = req.query.branch;

  if (branch) {
    const filtered = students.filter(s => s.branch === branch);
    return res.render("students", { students: filtered });
  }

  res.render("students", { students });
});

app.post("/delete-student/:id", (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter(s => s.id !== id);

  res.redirect("/students");
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});