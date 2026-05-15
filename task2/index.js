const express = require("express");
const db = require("./database"); // Import the file created above
const app = express();
const port = 3000;

app.use(express.json());

// Get all users
app.get("/users", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ data: rows });
  });
});

// Create a user
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  db.run(
    `INSERT INTO users (name, email) VALUES (?, ?)`,
    [name, email],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID });
    },
  );
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
