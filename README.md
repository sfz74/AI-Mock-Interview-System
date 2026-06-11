# AI-Powered Mock Interview & Recruitment Platform

This repository contains a MERN-stack AI mock interview and recruitment platform designed for candidates and recruiters.

## Features
- AI-driven interview generation and evaluation
- Recruiter campaign and candidate comparison dashboards
- Profile management with resume upload and GitHub connection
- Interview analytics and performance tracking
- Extensible OpenAI integration for resume/GitHub analysis

## Frontend
- React.js
- React Router
- Tailwind CSS
- Recharts

## Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- OpenAI / Cloudinary integration scaffolding

## Getting Started
1. Install dependencies for frontend and backend:
   - `npm install`
   - `cd backend && npm install`
2. Configure environment variables in `backend/.env`:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `OPENAI_API_KEY`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
3. Start the backend server:
   - `cd backend && npm run dev`
4. Start the frontend:
   - `npm run dev`

## Documentation
See the `docs/` folder for SRS, architecture, ER diagrams, API design, deployment workflow, and future scope.
