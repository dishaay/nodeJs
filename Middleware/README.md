# Backend Notes — Middleware & Authentication

## 1. What is Middleware?

Middleware is like a security guard which checks whether the user is valid or not, and only then it allows the verified user inside.

```
Request
↓
Middleware
↓
Controller
↓
Database
↓
Response
```

## 2. Example Flow — GET /api/users/me

Suppose you visit `GET /api/users/me` — request comes in.

Before it reaches `getMyProfile()`, middleware runs and checks:

```
Does token exist?
↓
Yes
↓
Is token valid?
↓
Yes
↓
Who is this user?
↓
Attach user to req.user
↓
Go to controller
```

Now your controller already knows who has logged in.

## 3. Controller vs Middleware

**Controller** — Does the work.
> "Create project."

**Middleware** — Checks permission.
> "Are you allowed to create a project?"

## 4. JWT Middleware Algorithm

- **Step 1:** Get the token from the request headers.
- **Step 2:** What if the user didn't send a token? It will deny the access.
- **Step 3:** If token exists, it will `jwt.verify()` and see if it's valid — if it's not valid, it will send `401 Unauthorized`.
- **Step 4:** If it's valid, it will successfully know who made the request.
- **Step 5:** It will find that user in MongoDB.
- **Step 6:** It will attach the user, `req.user = user`. Every request has their own `req`, so instead of writing `user = user` (which would overwrite if 1000 requests came up), since each request has their own `req`, it never overwrites.
- **Step 7:** After all checks pass, it will tell Express that everything is alright, you can go ahead and execute the next function — called `next()`.

Middleware is not the final destination — it sits between the request and the controller.

```
Request
   │
   ▼
Middleware
   │
   ▼
Controller
   │
   ▼
Response
```

### Final Middleware Algorithm

```
1. Read token from req.headers
↓
2. No token?
→ Return 401
↓
3. Verify token
↓
4. Invalid token?
→ Return 401
↓
5. Find user
↓
6. req.user = user
↓
7. next();
```

## 5. Middleware Code

**Step 1**

Express puts all request headers inside `req.headers`. One of those headers is:

```
Authorization: Bearer eyJhbGc...
```

So we write:

```js
const authHeader = req.headers.authorization;
```

The token is never saved in MongoDB. The frontend stores it in `localStorage` and sends it back with future requests.

The flow is:

```
Token
↓
jwt.verify()
↓
decoded.userId
↓
User.findById()
↓
req.user = user
↓
next()
```

If we don't have a try-catch, Express catches that unhandled error and typically returns a `500 Internal Server Error` (or your app could even terminate depending on how errors are handled). But that's not what we want.

An invalid token is not a server error. It's the client's fault. So we catch it ourselves and return:

```js
return res.status(401).json({
    message: "Invalid token"
});
```

Now the API behaves correctly.

`verify` returns a `decoded`.

## 6. What Does GET /me Mean?

```
Frontend
↓
GET /api/users/me
↓
JWT Middleware
↓
1. Read JWT
2. Verify JWT
3. Find User
4. req.user = user
5. next()
↓
getMe Controller
↓
return res.json(req.user)
```

## 7. What is a Controller?

The controller's job is to do the actual work and prepare the response.

```js
router.get("/me", protect, getMe);
```

This is almost English.

> "When someone requests /me, first run protect, then run getMe."

When someone sends `PUT /api/users/profile` — who is this "someone"? Can it be literally anyone? No.

So the route should be:

```
PUT /profile
↓
protect middleware
↓
updateProfile controller
```

Because only a logged-in user should be able to edit their profile.
