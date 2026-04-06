# Vulnerable Notes App Student Guide

## Purpose
This guide is for security training in an isolated lab.
The app is intentionally insecure.
Use only on your own machines, your own test data, and private environments.

## Learning Outcomes
By the end of this lab, students can:
1. Run a full-stack vulnerable app locally
2. Seed realistic vulnerable test data
3. Identify and exploit common web security flaws safely
4. Understand how frontend and backend vulnerabilities connect
5. Deploy the vulnerable lab to Vercel for controlled practice

## Lab Rules
1. Never target real systems
2. Never test on production data
3. Never share live vulnerable URLs publicly
4. Use throwaway credentials only
5. Reset data after each lab session

## Prerequisites
1. Node.js 18+ installed
2. npm installed
3. MongoDB Atlas database and network access enabled
4. Git installed
5. Vercel account (for deployment section)

## Step 1: Get the Project
From project root:

git clone https://github.com/prasadbhalerao1/xss.git
cd xss

If repository already exists locally, open it directly.

## Step 2: Install Dependencies
Backend:

cd backend
npm install

Frontend:

cd ../frontend
npm install

Go back to root if needed:

cd ..

## Step 3: Configure Environment Variables
Create backend environment file at backend/.env with:

MONGODB_URI=mongodb+srv://prasad9a38_db_user:YOUR_REAL_PASSWORD@cluster0.ad1iuy3.mongodb.net/vulnerable-notes?appName=Cluster0
PORT=5000

Create frontend environment file at frontend/.env.local with:

NEXT_PUBLIC_API_BASE=http://localhost:5000

Important:
1. Replace YOUR_REAL_PASSWORD with your actual Atlas password
2. Keep .env files private
3. Do not commit secrets

## Step 4: Seed the Database
From backend folder:

cd backend
npm run seed

Expected output includes:
1. Connected to MongoDB for seeding
2. Seed complete
3. Users inserted: 7
4. Notes inserted: 13

What seed includes:
1. Plain-text user credentials
2. Stored XSS examples
3. NoSQL injection practice payload references
4. Type confusion records and malformed HTML cases

## Step 5: Start the Backend
From backend folder:

npm run dev

Expected URL:
http://localhost:5000

Quick health check:
Open browser at http://localhost:5000

## Step 6: Start the Frontend
In a new terminal:

cd frontend
npm run dev

Expected URL:
http://localhost:3000

## Step 7: Core Student Workflow
1. Register a new user
2. Login with created user
3. Create normal note
4. Create note with HTML payload
5. View note on Dashboard and Public Feed
6. Add HTML comments in Public Feed
7. Visit Admin page and observe lack of protection
8. Delete notes created by different users

## Step 8: Vulnerability Exercises

### A. Stored XSS
Where to test:
1. Create Note content
2. Public Feed comment field

Sample payloads:
<script>alert('XSS-note')</script>
<img src=x onerror="alert('XSS-img')">
<svg onload="alert('XSS-svg')"></svg>

Expected behavior:
Payload executes because content is rendered as raw HTML.

### B. NoSQL Injection
Where to test:
1. Login request body

Use browser dev tools or API client with JSON body:

{
  "username": { "$ne": null },
  "password": { "$ne": null }
}

Alternative payload:

{
  "username": { "$regex": ".*" },
  "password": { "$regex": ".*" }
}

Expected behavior:
Possible login bypass because input is directly used in Mongo query.

### C. Broken Access Control
Where to test:
1. Delete notes from accounts you do not own
2. Access /admin without any auth

Expected behavior:
Operations succeed without ownership checks.

### D. Missing Input Validation
Where to test:
1. Create notes with oversized content
2. Send object/array values in fields
3. Insert malformed HTML

Expected behavior:
Backend accepts unexpected input types and structures.

## Step 9: API Endpoints for Manual Testing
1. POST /register
2. POST /login
3. GET /notes
4. POST /notes
5. DELETE /notes/:id
6. GET /public-notes
7. GET /search?q=...
8. POST /notes/:id/comments
9. GET /profile/:username
10. GET /admin

Base URL local:
http://localhost:5000

## Step 10: Deploy Backend to Vercel
1. Create new Vercel project
2. Set Root Directory to backend
3. Confirm backend/vercel.json is present
4. Add environment variable MONGODB_URI in Vercel
5. Deploy
6. Save backend deployment URL

## Step 11: Deploy Frontend to Vercel
1. Create second Vercel project
2. Set Root Directory to frontend
3. Confirm frontend/vercel.json is present
4. Add environment variable NEXT_PUBLIC_API_BASE with backend URL
5. Deploy frontend

## Step 12: Validate Deployment
1. Open frontend URL
2. Register and login
3. Create note with HTML payload
4. Confirm payload renders on dashboard/feed
5. Confirm admin page is publicly reachable

## Common Issues and Fixes

### Seed fails with placeholder message
Cause:
MONGODB_URI still contains <db_password>
Fix:
Use real password in backend/.env

### Frontend dev fails
Try:
1. cd frontend
2. npm install
3. npm run build
4. npm run dev

If still failing:
1. Delete frontend/node_modules
2. Delete frontend/package-lock.json
3. npm install
4. npm run dev

### Mongo connection timeout
1. Whitelist your current IP in Atlas
2. Verify username/password
3. Confirm cluster is running

## Instructor Checklist
1. Verify all students can run seed successfully
2. Verify each student demonstrates at least one XSS execution
3. Verify each student demonstrates one NoSQL injection attempt
4. Verify each student documents broken access control findings
5. Verify each student explains why these vulnerabilities happen

## Suggested Student Report Template
1. Environment setup proof (screenshots)
2. Payload used
3. Steps to reproduce
4. Observed result
5. Risk impact
6. Suggested secure fix

## Reset Between Batches
From backend folder:

npm run seed

This clears existing users and notes, then reloads training data.

## Final Reminder
This project is intentionally insecure for education.
Treat it like a controlled cyber range, not a production application.
