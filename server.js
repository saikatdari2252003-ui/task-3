const express = require("express");
const app = express();


app.use(express.json());

// In-memory data
let books = [
    { id: 1, title: "Book One", author: "Author A" },
    { id: 2, title: "Book Two", author: "Author B" }
];


// GET all books

app.get("/books", (req, res) => {
    res.json(books);
});


// POST a new book

app.post("/books", (req, res) => {
    const { title, author } = req.body;

    // Validate inputs
    if (!title || !author) {
        return res.status(400).json({ message: "Title and author are required" });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});


// PUT (Update book)

app.put("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    const { title, author } = req.body;

    // Update only if provided
    if (title) book.title = title;
    if (author) book.author = author;

    res.json(book);
});


// DELETE book

app.delete("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const exists = books.some(b => b.id === id);

    if (!exists) {
        return res.status(404).json({ message: "Book not found" });
    }

    books = books.filter(b => b.id !== id);

    res.json({ message: "Book deleted successfully" });
});


// Start server

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});