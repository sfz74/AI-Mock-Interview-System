# 🚀 Quick Start Guide - AI Mock Interview System

## Prerequisites

- Node.js installed
- MongoDB running locally (`mongod`)
- VS Code or any code editor

---

## ⚡ Start Backend

```bash
# Terminal 1 - Backend
cd c:\Users\hp\Desktop\mi1\backend
npm install
npm run dev
```

✅ Backend runs on: `http://localhost:5000`

Expected output:
```
Server running on port 5000
MongoDB connected
```

---

## ⚡ Start Frontend

```bash
# Terminal 2 - Frontend
cd c:\Users\hp\Desktop\mi1
npm install
npm run dev
```

✅ Frontend runs on: `http://localhost:5173` (or shown in terminal)

---

## 🔍 Verify Both Are Running

### Backend Health Check
```bash
curl http://localhost:5000/
# Should return: "AI Mock Interview Backend Running 🚀"
```

### Frontend Access
Open browser: `http://localhost:5173`

---

## 📚 API Routes Reference

| Method | Route | Purpose |
|--------|-------|---------|
| `POST` | `/api/auth/signup` | Register new user |
| `POST` | `/api/auth/login` | Login user |
| `POST` | `/api/interview/start` | Start interview |
| `POST` | `/api/interview/submit` | Submit answers |
| `GET` | `/api/interview/result` | Get results |
| `GET` | `/api/interview/history` | Get history |

---

## 🧪 Test Backend Endpoint

```bash
# 1. Register
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'

# Save the token from response, then:

# 2. Start Interview (replace TOKEN with actual token)
curl -X POST http://localhost:5000/api/interview/start \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"role": "Frontend"}'
```

---

## 🗄️ View MongoDB Data

### Using MongoDB Compass
1. Open MongoDB Compass
2. Connection: `mongodb://127.0.0.1:27017`
3. Database: `ai-mock-interview`
4. Collections: `users`, `interviews`

### Using Mongosh
```bash
mongosh "mongodb://127.0.0.1:27017/ai-mock-interview"
show collections
db.users.find()
db.interviews.find()
```

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# If in use, change PORT in backend/.env to 5001
```

### MongoDB connection error
```bash
# Start MongoDB (if not already running)
mongod

# Or verify it's running
mongosh
```

### Frontend can't reach backend
- Check CORS is enabled (it is in server.js)
- Verify backend URL in `frontend/src/services/api.ts`
- Should be: `http://localhost:5000/api`

---

## 🎯 User Flow

1. **Register** → Email + password
2. **Login** → Get JWT token
3. **Start Interview** → Select role (Frontend/Backend/HR)
4. **Answer Questions** → Type responses
5. **Get Results** → Score + feedback
6. **View History** → All past interviews

---

## 📝 Notes

- JWT tokens expire after 7 days
- All interview endpoints require authentication
- Interview questions are pre-defined per role
- Scoring is based on answer length and keywords
- MongoDB stores all user & interview data

---

## 🆘 Need Help?

1. Check backend console for error messages
2. Check browser DevTools → Network tab
3. Verify .env variables are set
4. Ensure MongoDB is running
5. Check API endpoint URLs

---

**System is now ready! 🎉**

Start with:
- Backend: `npm run dev` in `/backend`
- Frontend: `npm run dev` in root directory
