# Blog CRUD API

A simple **CRUD (Create, Read, Update, Delete) blogging platform** built with **Node.js**, **Express**, **MongoDB**, and **Mongoose**.  
This project was developed as an individual backend assignment and includes a minimal Apple-style frontend interface for testing the API.

---

## 🚀 Features

- RESTful CRUD API
- Create, read, update, and delete blog posts
- MongoDB database with Mongoose ODM
- Schema validation and timestamps
- Proper HTTP status codes and error handling
- Simple minimal frontend interface (Apple-style design)
- Uses **Mongoose** (not the native MongoDB driver)

---

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- HTML, CSS, Vanilla JavaScript (frontend)

---

## 📂 Project Structure

blog-crud-api/
├─ models/
│ └─ Blog.js
├─ routes/
│ └─ blogs.js
├─ public/
│ └─ index.html
├─ server.js
├─ package.json
├─ package-lock.json

---

## 📌 API Endpoints

| Method | Endpoint        | Description              |
|------:|-----------------|--------------------------|
| GET   | `/blogs`        | Get all blog posts       |
| GET   | `/blogs/:id`    | Get a single blog post   |
| POST  | `/blogs`        | Create a new blog post   |
| PUT   | `/blogs/:id`    | Update a blog post       |
| DELETE| `/blogs/:id`    | Delete a blog post       |

---

## 🧱 Blog Schema

```js
{
  title:   String (required),
  body:    String (required),
  author:  String (default: "Anonymous"),
  timestamps: true
}
