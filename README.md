                    Task Management API
A secure RESTful API built with Node.js, Express.js, and MongoDB. This application allows users to register, log in, and manage their personal tasks with full CRUD functionality.

                         Features
User Authentication: Secure signup and login using JWT (JSON Web Tokens).

Password Hashing: Industry-standard security using bcrypt.

Task CRUD: Create, Read, Update, and Delete tasks.

Data Protection: Users can only access and manage their own tasks.

Error Handling: Centralized middleware for consistent error responses.

Security: Rate limiting to prevent brute-force attacks.

         Tech Stack
Runtime: Node.js (ES6+ Syntax)

Framework: Express.js

Database: MongoDB with Mongoose ODM

Auth: JWT & Bcrypt

Environment: Dotenv



 API Documentation
 Authentication Endpoints
 Method: POST,     
 Endpoint: /api/users/register, /api/users/login             
 Description: Register        ,         Login
 Auth Required:    NO         ,         No
 

 Method,Endpoint,Description,Auth Required
GET,/api/tasks,Get all tasks for the user,Yes
POST,/api/tasks,Create a new task,Yes
GET,/api/tasks/:id,Get a specific task by ID,Yes
PUT,/api/tasks/:id,Update a task,Yes
DELETE,/api/tasks/:id,Delete a task,Yes

"# Task-Mgt-Api" 
