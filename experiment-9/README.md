# Experiment 9: Implement User Authentication using Node.js, Express.js, MongoDB, and JWT

## 1. Aim of the Experiment
To implement a secure, stateless user authentication system in a web application using **Node.js**, **Express.js**, **MongoDB (Mongoose)**, and **JSON Web Tokens (JWT)** with password hashing via **bcryptjs**.

## 2. Resources Utilized
- **Runtime:** Node.js (v18+ / v20+)
- **Backend Framework:** Express.js
- **Database:** MongoDB & Mongoose ODM (with seamless in-memory fallback for immediate testing)
- **Security & Cryptography:** `jsonwebtoken` (JWT), `bcryptjs`
- **Frontend UI:** HTML5, CSS3, Basic Bootstrap 5 (CDN), Vanilla JavaScript Fetch API
- **Version Control:** Git & GitHub

## 3. Architecture & Security Flow
1. **User Registration (`POST /api/register`):**
   - The user submits their name, email, and password.
   - The password is salted with 10 rounds and hashed with `bcryptjs`.
   - The hashed user object is stored in the MongoDB collection.
2. **User Login (`POST /api/login`):**
   - The user submits credentials.
   - The server verifies user existence and validates the password using `bcrypt.compare()`.
   - Upon successful verification, the server generates a cryptographically signed **JSON Web Token (JWT)** containing non-sensitive payload data (`id`, `name`, `email`, `role`) with an expiration period (2 hours).
3. **Protected Route Authorization (`GET /api/profile`):**
   - The client includes the token in the `Authorization` header: `Bearer <token>`.
   - The `verifyToken` middleware validates the signature against the server's `JWT_SECRET`.
   - Authorized requests access the protected controller; unauthorized requests receive `401 Unauthorized` or `403 Forbidden`.
4. **Logout:**
   - The client removes the token from `localStorage`, immediately terminating access to protected endpoints.

## 4. Project Directory Structure
```
experiment-9/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

## 5. Execution & Testing Instructions

### Local Execution:
```bash
# Navigate to the experiment folder
cd experiment-9

# Install dependencies
npm install

# Start the Node.js server
npm start
```
Open your browser at `http://localhost:3000`.

### Testing Endpoints via cURL or Postman:
1. **Register:**
   ```bash
   curl -X POST http://localhost:3000/api/register \
     -H "Content-Type: application/json" \
     -d '{"name":"Kavya Agarwal","email":"kavya@example.com","password":"secretpassword123","role":"Student"}'
   ```
2. **Login:**
   ```bash
   curl -X POST http://localhost:3000/api/login \
     -H "Content-Type: application/json" \
     -d '{"email":"kavya@example.com","password":"secretpassword123"}'
   ```
3. **Access Protected Route:**
   ```bash
   curl -X GET http://localhost:3000/api/profile \
     -H "Authorization: Bearer <PASTE_JWT_TOKEN_HERE>"
   ```

---
**Author:** Kavya Agarwal  
**GitHub Profile:** [https://github.com/kavya141106](https://github.com/kavya141106)
