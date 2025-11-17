const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static(__dirname));

let books = [];

// ADD BOOK
app.post("/add", (req, res) => {
  books.push(req.body);
  res.json({ msg: "added" });
});

// LIST ALL BOOKS
app.get("/list", (req, res) => res.json(books));

// DELETE BOOK
app.delete("/delete/:id", (req, res) => {
  books.splice(req.params.id, 1);
  res.json({ msg: "deleted" });
});

// UPDATE BOOK (EDIT)
app.put("/update/:id", (req, res) => {
  books[req.params.id] = req.body;
  res.json({ msg: "updated" });
});

// START SERVER
app.listen(3000, () => console.log("Server running on 3000"));
