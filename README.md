# 📚 Book Management REST API

A simple REST API built using **Node.js** and **Express.js** for managing a list of books.

## Features

- Get all books
- Add a new book
- Update a book
- Delete a book

## Technologies Used

- Node.js
- Express.js
- Postman

## API Endpoints

### GET /books

Returns all books.

### POST /books

Adds a new book.

Example Body:

```json
{
  "title": "Atomic Habits",
  "author": "James Clear"
}
```

### PUT /books/:id

Updates an existing book.

Example:

```json
{
  "title": "Updated Book",
  "author": "Updated Author"
}
```

### DELETE /books/:id

Deletes a book by ID.

## Run the Project

```bash
npm install
node server.js
```

Server runs at:

```
http://localhost:3000
```