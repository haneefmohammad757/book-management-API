const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory books array
let books = [
    {
        id: 1,
        title: "Programming in java",
        author: "james gossling"
    },
    {
        id: 2,
        title: "c language fundamentals",
        author: "Dennis Ritchie"
    }
];


app.get("/", (req, res) => {
    res.send("Welcome to the Book API!");
});


app.get("/books", (req, res) => {
    res.json(books);
});

// POST - Add a new book
app.post("/books", (req, res) => {

    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            message: "Title and Author are required"
        });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author
    };

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });

});

// PUT - Update a book
app.put("/books/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const { title, author } = req.body;

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    if (title) book.title = title;
    if (author) book.author = author;

    res.json({
        message: "Book updated successfully",
        book
    });

});

// DELETE - Remove a book
app.delete("/books/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    books.splice(index, 1);

    res.json({
        message: "Book deleted successfully"
    });

});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});