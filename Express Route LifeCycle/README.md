## Project Module

### Purpose of `projectController.js`

Every feature has its own controller.

The Project Controller contains all the business logic related to projects.

Responsibilities:
- Create a project
- View all projects
- View a single project
- Update a project
- Delete a project

The controller **contains the business logic**.

---

# Create Project Flow

```
Receive Request
        ↓
Extract req.body
        ↓
Validate required fields
        ↓
Create new Project
        ↓
createdBy = req.user._id
        ↓
Save in MongoDB
        ↓
Return Success Response
```

---

# HTTP Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Success (GET, Update, Delete) |
| 201 | Resource Created |
| 400 | Bad Request / Validation Failed |
| 401 | Unauthorized (Invalid or Missing Token) |
| 403 | Forbidden (User is logged in but not allowed) |
| 404 | Resource Not Found |
| 500 | Internal Server Error |

---

# getProjects()

Flow:

```
Frontend
      ↓
GET /api/projects
      ↓
projectController
      ↓
MongoDB
      ↓
Return Every Project
```

---

# What is `.populate()`?

MongoDB stores:

```
createdBy

↓

687ab213...
```

That ObjectId is useful for MongoDB, but not for the frontend.

The frontend wants something like:

```
Created By: Disha
```

Using:

```js
.populate("createdBy")
```

Mongoose automatically replaces the ObjectId with the complete User document.

We can limit the returned fields:

```js
.populate("createdBy", "username avatar")
```

Now only:

- username
- avatar

are returned.

Sensitive fields like password and email are not included.

Conceptually:

```
Project.find()

↓

Sort by newest

↓

Replace createdBy ID with User

↓

Return Projects
```

---

# Sorting

Newest first:

```js
.sort({ createdAt: -1 })
```

Meaning:

- `-1` → Descending
- `1` → Ascending

---

# getProjectById()

Flow:

```
Receive Request

↓

Extract id from req.params

↓

Find Project by ID

↓

Project Exists?

      ↓ No
Return 404

      ↓ Yes

Return Project
```

---

# Project Routes

The routes **never contain business logic**.

Their only responsibility is deciding:

> Which controller should handle this request?

Flow:

```
User Request

↓

projectRoutes.js

↓

Correct Controller

↓

MongoDB
```

---

# How Express Routing Works

```
Incoming Request

↓

server.js

↓

Which Base Route?

↓

projectRoutes.js

↓

Check Route 1

↓

No

↓

Check Route 2

↓

No

↓

Check Route 3

↓

YES

↓

Run Middleware

↓

Run Controller
```

---

# Middleware Flow

Suppose the request is:

```
POST /api/projects
```

Route:

```js
router.post("/", protect, createProject);
```

Express executes functions **from left to right**.

```
Request

↓

protect()

↓

Extract JWT

↓

Verify Token

↓

Find User

↓

req.user = user

↓

next()

↓

createProject()

↓

MongoDB

↓

Response
```

---

# req.body vs req.params vs req.user

## req.body

Contains data sent from the frontend.

Example:

```json
{
  "title": "BuildSpace",
  "description": "Developer Platform"
}
```

Used in:

- POST
- PUT
- PATCH

---

## req.params

Contains values present in the URL.

Example:

```
GET /api/projects/687ab213
```

becomes

```js
req.params.id
```

---

## req.user

Created by the authentication middleware.

It contains the currently logged-in user.

Example:

```js
req.user._id
req.user.username
req.user.email
```

Important:

`req.user` **does not exist automatically.**

It only exists because the `protect` middleware adds it:

```js
req.user = user;
```

---

# app.use()

Example:

```js
app.use("/api/projects", projectRoutes);
```

This tells Express:

> Every request beginning with `/api/projects`
> should be handled by `projectRoutes.js`.

Inside `projectRoutes.js`:

```js
router.get("/")
```

Final endpoint becomes:

```
GET /api/projects
```

Another example:

```js
router.get("/:id")
```

becomes

```
GET /api/projects/:id
```

---

# Authentication vs Authorization

## Authentication

Answers:

> Who are you?

Verified using JWT.

---

## Authorization

Answers:

> Are you allowed to perform this action?

Example:

```js
project.createdBy.toString() === req.user._id.toString()
```

If they don't match:

```
403 Forbidden
```

---

# Biggest Takeaway

The middleware modifies the same request object.

Initially:

```
req

↓

headers
body
params
```

After middleware:

```
req

↓

headers
body
params
user
```

The controller receives the exact same request object, now with:

```js
req.user
```

available.
