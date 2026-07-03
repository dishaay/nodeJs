# Chat CRUD App

A simple CRUD (Create, Read, Update, Delete) chat application built with **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, and **EJS**.

This project demonstrates the basics of server-side rendering, RESTful routing, database operations, and form handling using the Express framework.

---

## Features

* View all chats
* Create a new chat
* Edit existing chat messages
* Delete chats
* Confirmation popup before deleting a chat
* RESTful routing using `method-override`
* MongoDB database integration using Mongoose

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* EJS
* HTML
* CSS
* JavaScript

---

## Project Structure

```text
chat-crud-app/
│
├── models/
│   └── chat.js
│
├── public/
│   ├── css/
│   └── js/
│       └── app.js
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   └── edit.ejs
│
├── init.js
├── index.js
├── package.json
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project folder:

```bash
cd chat-crud-app
```

Install dependencies:

```bash
npm install
```

Start MongoDB.

Run the application:

```bash
node index.js
```

Open your browser and visit:

```text
http://localhost:8080/chats
```

---

## Dependencies

* express
* mongoose
* ejs
* method-override

---

## Learning Outcomes

Through this project, I learned:

* Building RESTful CRUD applications
* Connecting Express with MongoDB
* Creating and using Mongoose models
* Dynamic page rendering with EJS
* Route parameters and form handling
* Updating and deleting documents in MongoDB
* Using `method-override` for PUT and DELETE requests
* Serving static files in Express
* Client-side confirmation dialogs using JavaScript

---

## Future Improvements

* User authentication
* Responsive UI
* Search chats
* Chat timestamps with better formatting
* Flash messages for successful operations
* Better styling with Bootstrap or Tailwind CSS

---


