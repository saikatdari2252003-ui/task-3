📚 Book Management REST API

A simple backend project built using Node.js and Express.js to perform CRUD operations on a list of books.
No frontend or database is required. All operations are tested using Postman or Hoppscotch.

🚀 Tech Stack

⬤ Node.js

⬤ Express.js

⬤ Hoppscotch (for testing APIs)

🎯 Project Objective

To create a backend-only REST API capable of:

⬤ Adding books

⬤ Retrieving books

⬤ Updating books

⬤ Deleting books

The project uses an in-memory array, so no external database is used.

🛠 Features

⬤ Simple and clean Express.js setup

⬤ Full CRUD operations

⬤ JSON request and response

⬤ No external database

⬤ Testable through Hoppscotch

Task3/
│── server.js
│── package.json
└── README.md

📦 Installation

1. Install Node.js

2. Inside your project folder, run:

npm install express

▶ Run the Server

node server.js

Server will start at:

http://localhost:3000

📘 API Endpoints
1️⃣ GET /books

Returns list of all books.

2️⃣ POST /books

Adds a new book.
Request Body (JSON):

{
  "title": "New Book",
  "author": "Tanmay Dari"
}

3️⃣ PUT /books/:id

Updates an existing book by ID.
Example Body:

{
  "title": "Updated Title"
}

4️⃣ DELETE /books/:id

Deletes a book using its ID.

🧪 Testing with Hoppscotch

1. Select GET, POST, PUT, or DELETE.

2. Enter the correct URL (example):

http://localhost:3000/books

3. For POST/PUT:

Go to Body

Select raw → JSON

Enter valid JSON data

4. Click Send to test.