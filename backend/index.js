import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "ciacloud.in",
  user: "tpuser",
  password: "%TGBbgt5",
  database: "tpdb",
});

db.connect(err => {
  if (err) console.error("❌ DB Error", err);
  else console.log("✅ MySQL Connected");
});

app.get("/api/tickets", (req, res) => {
  db.query("SELECT * FROM payal_tickets ORDER BY id DESC", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.post("/api/tickets", (req, res) => {
  const { customerName, email, category, description } = req.body;
  db.query(
    `INSERT INTO payal_tickets
     (customerName,email,category,description,status)
     VALUES (?,?,?,?, 'Open')`,
    [customerName, email, category, description],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Ticket Created" });
    }
  );
});

app.put("/api/tickets/:id", (req, res) => {
  db.query(
    "UPDATE payal_tickets SET status=? WHERE id=?",
    [req.body.status, req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Updated" });
    }
  );
});

app.delete("/api/tickets/:id", (req, res) => {
  db.query(
    "DELETE FROM payal_tickets WHERE id=?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Deleted" });
    }
  );
});

app.listen(5000, () =>
  console.log("🚀 Backend running at http://localhost:5000")
);

