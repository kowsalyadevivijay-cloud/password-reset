# 🔐 Password Reset Flow (React + Node.js)

A full-stack authentication and password recovery application built with **React (Bootstrap 5)**, **Node.js (Express)**, **MongoDB**, and **Nodemailer**.

## 🔄 How It Works

1. **📩 Request Reset (`/forgot-password`):** User submits their registered email.
2. **⏳ Generate & Email Token:** Backend verifies the user in MongoDB, generates a random string with a **10-minute expiry**, and emails the reset link via Nodemailer.
3. **🛡️ Verify Link (`/reset-password/:token`):** Frontend validates the token via `GET /api/auth/verify-token/:token`. If invalid or expired, an alert is displayed.
4. **✅ Update Password:** Valid users submit a new password, which is hashed (`bcryptjs`), saved to MongoDB, and the reset token is cleared.

## 🛠️ Tech Stack

* **🎨 Frontend:** React (Vite), React Router, Axios, Bootstrap 5, Bootstrap Icons
* **⚙️ Backend:** Node.js, Express, Mongoose, `bcryptjs`, `jsonwebtoken`, Nodemailer
* **🗄️ Database:** MongoDB Atlas

## 🚀 Local Setup

### 🔧 Backend
```bash
cd backend
cp .env.example .env
npm install
npm start
```
**Required `.env` variables:** `PORT`, `MONGO_URI`, `JWT_SECRET`, `EMAIL_USER`, `EMAIL_PASS`, `CLIENT_URL`

### 💻 Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
**Required `.env` variable:** `VITE_API_URL`

## 📡 API Endpoints

| Method | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Register a new user |
| `POST` | `/api/auth/login` | Authenticate user |
| `POST` | `/api/auth/forgot-password` | Generate token (10m expiry) & email link |
| `GET` | `/api/auth/verify-token/:token` | Verify token validity & expiry |
| `POST` | `/api/auth/reset-password` | Save new password & clear token |

## ☁️ Deployment

* **🖥️ Backend (Render):** Root dir `backend`, build `npm install`, start `npm start`, set `CLIENT_URL` to Netlify URL.
* **🌐 Frontend (Netlify):** Base dir `frontend`, build `npm run build`, publish `dist`, set `VITE_API_URL` to Render URL. 
## 🔗 Links

* **🐙 GitHub:** https://github.com/kowsalyadevivijay-cloud/password-reset
* **🌍 Frontend:** `<https://passwordflowreset.netlify.app>`
* **⚡ Backend:** `<https://password-reset-ug7p.onrender.com>`
