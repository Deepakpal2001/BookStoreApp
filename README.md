# 📚 BookStore App

A full-stack MERN bookstore web app where users can sign up, log in and browse books.

🌐 **Live Demo:** 
🔗 **API:** https://bookstoreapp-frontend-vhah.onrender.com

> ⏳ Hosted on Render's free tier, so the first request may take up to 50 seconds to wake the server.

## 🛠️ Tech Stack

- ⚛️ **Frontend:** React (Vite), React Router, Axios
- 🟢 **Backend:** Node.js, Express.js
- 🍃 **Database:** MongoDB Atlas with Mongoose
- 🔐 **Other:** bcryptjs (password hashing), CORS, dotenv

## ✨ Features

- 👤 User signup and login with hashed passwords
- 📖 Browse the book collection
- 🔌 REST API built with Express
- 🚀 Deployed on Render (backend as Web Service, frontend as Static Site)

## 📁 Project Structure

```
BookStoreApp/
├── Backend/    # Express server, routes, controllers, models
└── Frontend/   # React (Vite) client
```

## 📡 API Routes

| Method | Endpoint        | Description       |
| ------ | --------------- | ----------------- |
| GET    | `/book`         | Get all books     |
| POST   | `/user/signup`  | Register a user   |
| POST   | `/user/login`   | Login a user      |

## 💻 Run Locally

**1. Clone the repo**

```bash
git clone https://github.com/Deepakpal2001/BookStoreApp.git
cd BookStoreApp
```

**2. Backend** 🟢

```bash
cd Backend
npm install
```

Create a `.env` file in `Backend/`:

```env
PORT=4001
MongoDBURI=your_mongodb_connection_string
```

```bash
npm run dev
```

**3. Frontend** ⚛️

```bash
cd Frontend
npm install
```

Create a `.env` file in `Frontend/`:

```env
VITE_API_URL=http://localhost:4001
```

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## 👨‍💻 Developer

**Deepak Pal**
