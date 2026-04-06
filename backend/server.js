require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const User = require('./models/User');
const Note = require('./models/Note');

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.json({
    message: 'Vulnerable Notes App backend is running',
    warning: 'Intentionally insecure for educational testing only.'
  });
});

app.post('/register', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ message: 'User registered', user });
  } catch (error) {
    res.status(500).json({ message: 'Register error', error: String(error) });
  }
});

app.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({
      username: req.body.username,
      password: req.body.password
    });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = Buffer.from(String(user.username)).toString('base64');

    res.json({
      message: 'Login successful',
      token,
      user
    });
  } catch (error) {
    res.status(500).json({ message: 'Login error', error: String(error) });
  }
});

app.get('/notes', async (req, res) => {
  try {
    const notes = await Note.find({});
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Fetch notes error', error: String(error) });
  }
});

app.post('/notes', async (req, res) => {
  try {
    const note = await Note.create(req.body);
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: 'Create note error', error: String(error) });
  }
});

app.delete('/notes/:id', async (req, res) => {
  try {
    const deleted = await Note.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted note', deleted });
  } catch (error) {
    res.status(500).json({ message: 'Delete note error', error: String(error) });
  }
});

app.get('/public-notes', async (req, res) => {
  try {
    const notes = await Note.find({ isPublic: true });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Public notes error', error: String(error) });
  }
});

app.get('/search', async (req, res) => {
  try {
    const query = req.query.q || '';
    const notes = await Note.find({
      $or: [{ title: { $regex: query, $options: 'i' } }, { content: { $regex: query, $options: 'i' } }]
    });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Search error', error: String(error) });
  }
});

app.post('/notes/:id/comments', async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { $push: { comments: { body: req.body.body } } },
      { new: true }
    );
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: 'Comment error', error: String(error) });
  }
});

app.get('/profile/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    const notes = await Note.find({ userId: user ? user._id : null });
    res.json({ user, notes });
  } catch (error) {
    res.status(500).json({ message: 'Profile error', error: String(error) });
  }
});

app.get('/admin', async (req, res) => {
  try {
    const users = await User.find({});
    const notes = await Note.find({});
    res.json({
      warning: 'No admin protection at all',
      users,
      notes
    });
  } catch (error) {
    res.status(500).json({ message: 'Admin error', error: String(error) });
  }
});

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
}

module.exports = app;
