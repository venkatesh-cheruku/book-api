const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Sample data
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "Atomic Habits", author: "James Clear" }
];

// GET all books
app.get("/books", (req, res) => {
  res.json(books);
});

// POST a new book
app.post("/books", (req, res) => {
  const newBook = req.body;

  if (!newBook || !newBook.id || !newBook.title || !newBook.author) {
    return res.status(400).json({
      message: "Please provide id, title and author"
    });
  }

  books.push(newBook);

  res.status(201).json({
    message: "Book added successfully",
    book: newBook
  });
});

// PUT (Update a book)
app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find(b => b && b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  book.title = req.body.title;
  book.author = req.body.author;

  res.json({
    message: "Book updated successfully",
    book
  });
});

// DELETE a book
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  books = books.filter(book => book && book.id !== id);

  res.json({
    message: "Book deleted successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});