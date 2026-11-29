/**
 * Experiment 9: User Authentication using Node.js, Express.js, MongoDB, and JWT
 * Author: Kavya Agarwal (https://github.com/kavya141106)
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'kavya_secure_jwt_secret_key_2026';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-Memory User Store (Ensures plug-and-play execution without mandatory local MongoDB setup)
// Also supports MongoDB/Mongoose connection if MONGO_URI is configured
let usersDB = [];

let mongoose;
let User;
try {
  mongoose = require('mongoose');
  const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'Student' },
    createdAt: { type: Date, default: Date.now }
  });
  User = mongoose.models.User || mongoose.model('User', userSchema);

  const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/auth_lab_db';
  mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 2000 })
    .then(() => console.log(' Connected to MongoDB instance successfully.'))
    .catch(() => console.log(' MongoDB not detected locally - utilizing high-speed In-Memory Store.'));
} catch (err) {
  console.log(' Running with integrated In-Memory Store.');
}

// ================= JWT Authentication Middleware =================
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'Access Denied: No Bearer token provided.' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    return res.status(403).json({ success: false, message: 'Invalid or Expired Token.' });
  }
};

// ================= API Routes =================

// 1. User Registration Route
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields.' });
    }

    // Check if user already exists
    let existing = usersDB.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!existing && User && mongoose?.connection?.readyState === 1) {
      existing = await User.findOne({ email });
    }

    if (existing) {
      return res.status(400).json({ success: false, message: 'Email already registered. Please login.' });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role || 'Student',
      createdAt: new Date().toISOString()
    };

    usersDB.push(newUser);

    if (User && mongoose?.connection?.readyState === 1) {
      const dbUser = new User({ name, email, password: hashedPassword, role: newUser.role });
      await dbUser.save();
    }

    return res.status(201).json({
      success: true,
      message: 'User registered successfully! You may now login.'
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error during registration.', error: err.message });
  }
});

// 2. User Login Route
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }

    // Find User
    let user = usersDB.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user && User && mongoose?.connection?.readyState === 1) {
      user = await User.findOne({ email });
    }

    if (!user) {
      return res.status(404).json({ success: false, message: 'Invalid email or user not found.' });
    }

    // Validate Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials. Incorrect password.' });
    }

    // Generate JWT Token (Expires in 2 hours)
    const tokenPayload = {
      id: user.id || user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '2h' });

    return res.status(200).json({
      success: true,
      message: 'Authentication successful!',
      token,
      user: {
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error during login.', error: err.message });
  }
});

// 3. Protected Dashboard / Profile Route (Requires JWT Token)
app.get('/api/profile', verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Access granted to protected route!',
    user: req.user,
    timestamp: new Date().toISOString()
  });
});

// 4. Logout Route (Client-side clears token; API provides acknowledgment)
app.post('/api/logout', verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully. Token discarded.'
  });
});

// Default catch-all to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` Experiment 9: JWT Authentication Service`);
  console.log(` Server running at: http://localhost:${PORT}`);
  console.log(` GitHub Repository: https://github.com/kavya141106`);
  console.log(`=======================================================`);
});
