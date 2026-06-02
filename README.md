# Blog CRUD API

## Overview

Blog CRUD API is a full-stack web application that provides a simple blogging platform where users can create, read, update, and delete blog posts. The project was developed to demonstrate backend development concepts, RESTful API design, database integration, and full-stack communication between client and server.

The application uses MongoDB for persistent data storage and Mongoose as an Object Data Modeling (ODM) library for schema definition and data validation.

## Features

* Create new blog posts
* View all blog posts
* View a single blog post
* Update existing blog posts
* Delete blog posts
* MongoDB database integration
* Mongoose schema validation
* Automatic timestamps
* Error handling and validation
* Minimal frontend interface for testing API functionality

## Technologies Used

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Frontend

* HTML5
* CSS3
* Vanilla JavaScript

## Project Architecture

The project follows a modular backend architecture:

* Models layer for database schemas
* Routes layer for API endpoints
* Express server for request handling
* MongoDB database for data persistence
* Frontend client for interacting with the API

## Project Structure

```text
blog-crud-api/
├── models/
│   └── Blog.js
├── routes/
│   └── blogs.js
├── public/
│   └── index.html
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## API Endpoints

| Method | Endpoint   | Description                   |
| ------ | ---------- | ----------------------------- |
| GET    | /blogs     | Retrieve all blog posts       |
| GET    | /blogs/:id | Retrieve a specific blog post |
| POST   | /blogs     | Create a new blog post        |
| PUT    | /blogs/:id | Update an existing blog post  |
| DELETE | /blogs/:id | Delete a blog post            |

## Blog Schema

```javascript
{
  title: String,
  body: String,
  author: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Learning Outcomes

Through this project, I gained practical experience in:

* REST API development
* Backend development using Express.js
* MongoDB database integration
* Mongoose ODM implementation
* CRUD operations
* Data validation
* HTTP request and response handling
* Error handling and debugging
* Client-server communication
* Software project organization

## My Contribution

I independently implemented:

* Express.js server architecture
* RESTful API endpoints
* MongoDB integration using Mongoose
* Blog data schema design
* CRUD functionality
* Validation and error handling
* Frontend interface for API testing
* Route organization and project structure

## Future Improvements

* User authentication and authorization
* JWT-based login system
* Role-based permissions
* Comment system
* Search and filtering functionality
* Pagination support
* Rich text editor
* Image upload support
* Docker deployment
* Cloud database hosting



## License

This project was developed for educational purposes as part of software engineering coursework.
