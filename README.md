# 🏛️ AI-Based Smart Complaint Management System

A full-stack MERN application with AI-powered complaint analysis, built for the ESE Examination — AI Driven Full Stack Development (AI308B), 4th Semester.

## 🔗 Live URLs
- **Frontend:** `https://complaint-frontend.onrender.com`
- **Backend API:** `https://complaint-backend.onrender.com`

---

## 🌟 Features

- **Complaint Registration** — Citizens submit complaints with name, email, title, description, category, and location
- **Complaint Tracking** — View all complaints, filter by category/status, search by location
- **AI Analysis** — Claude AI detects priority (Low/Medium/High/Critical), recommends department, summarizes the complaint, and generates an auto-response
- **Status Management** — Admin can update complaint status (Pending → In Progress → Resolved)
- **JWT Authentication** — Secure login/signup with bcrypt password hashing
- **Protected Routes** — All complaint APIs require valid JWT token

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas + Mongoose |
| AI | Anthropic Claude API (claude-opus-4-5) |
| Auth | JWT + bcrypt |
| Deployment | Render (Frontend + Backend) |

---

## 📁 Project Structure

```
complaint-system/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── complaintController.js
│   │   └── aiController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Complaint.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── complaintRoutes.js
│   │   └── aiRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   └── Navbar.js
        ├── context/
        │   └── AuthContext.js
        ├── pages/
        │   ├── Login.js
        │   ├── Register.js
        │   ├── Dashboard.js
        │   ├── ComplaintForm.js
        │   ├── ComplaintList.js
        │   └── ComplaintDetail.js
        ├── api.js
        ├── App.js
        ├── index.js
        └── index.css
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login + get token |
| GET | `/api/auth/me` | Get profile (protected) |

### Complaints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/complaints` | Add complaint (public) |
| GET | `/api/complaints` | Get all complaints (protected) |
| GET | `/api/complaints/:id` | Get one complaint (protected) |
| PUT | `/api/complaints/:id` | Update status (protected) |
| DELETE | `/api/complaints/:id` | Delete complaint (protected) |
| GET | `/api/complaints/search?location=X` | Search by location (protected) |

### AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/analyze` | Analyze complaint with Claude AI (protected) |

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Anthropic API key

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Fill in MONGO_URI, JWT_SECRET, ANTHROPIC_API_KEY
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Set REACT_APP_API_URL=http://localhost:5000/api
npm start
```

---

## 🚀 Deployment on Render

### Backend
1. New Web Service → connect GitHub repo
2. Root Directory: `backend`
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `ANTHROPIC_API_KEY`

### Frontend
1. New Static Site → connect GitHub repo
2. Root Directory: `frontend`
3. Build Command: `npm run build`
4. Publish Directory: `build`
5. Add environment variable: `REACT_APP_API_URL=https://your-backend.onrender.com/api`

---

## 👨‍💻 Author

**Yashash Tyagi**  
B.Tech CSE (AI/ML), Semester 4  
KIET Group of Institutions, Ghaziabad  

GitHub: [@YASHASH1](https://github.com/YASHASH1)  
LinkedIn: [yashash-tyagi](https://linkedin.com/in/yashash-tyagi)
