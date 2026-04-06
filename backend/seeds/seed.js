require('dotenv').config();
const mongoose = require('mongoose');

const User = require('../models/User');
const Note = require('../models/Note');

async function seed() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri || mongoUri.includes('<db_password>')) {
    throw new Error('Set a real MONGODB_URI in backend/.env before seeding.');
  }

  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB for seeding');

  await User.deleteMany({});
  await Note.deleteMany({});

  const users = await User.insertMany([
    { username: 'admin', password: 'admin123' },
    { username: 'alice', password: 'alice123' },
    { username: 'bob', password: 'bob123' }
  ]);

  const admin = users[0];
  const alice = users[1];
  const bob = users[2];

  const notes = [
    {
      title: 'Welcome Note',
      content: '<p>Welcome to Vulnerable Notes App</p>',
      userId: admin._id,
      isPublic: true,
      comments: [{ body: 'First comment from seed data.' }]
    },
    {
      title: 'Stored XSS Demo',
      content:
        "<img src=x onerror=\"alert('Stored XSS from seeded note')\" /><p>If rendered unsafely, this executes.</p>",
      userId: alice._id,
      isPublic: true,
      comments: [
        {
          body: "<svg onload=\"alert('XSS from seeded comment')\"></svg>"
        }
      ]
    },
    {
      title: 'Injection Practice',
      content:
        '<p>Try login body with {"username":{"$ne":null},"password":{"$ne":null}} for NoSQL injection tests.</p>',
      userId: bob._id,
      isPublic: true,
      comments: [{ body: 'NoSQL query operators can bypass weak login filters.' }]
    }
  ];

  await Note.insertMany(notes);

  console.log('Seed complete');
  console.log(`Users inserted: ${users.length}`);
  console.log(`Notes inserted: ${notes.length}`);

  await mongoose.disconnect();
}

seed()
  .then(() => process.exit(0))
  .catch(async (err) => {
    console.error('Seed failed:', err.message);
    try {
      await mongoose.disconnect();
    } catch {
      // ignore
    }
    process.exit(1);
  });
