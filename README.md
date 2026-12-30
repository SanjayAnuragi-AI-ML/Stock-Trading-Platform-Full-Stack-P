<div align="center">

# 📈 TradeVista

### A full-stack stock trading and investment platform

Inspired by modern discount brokerage platforms, built with the MERN-style stack.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

[🌐 Live Demo](YOUR_LIVE_LINK) · [🐞 Report Bug](https://github.com/sanjaygill-ai-ml/YOUR_REPO_NAME/issues) · [✨ Request Feature](https://github.com/sanjaygill-ai-ml/YOUR_REPO_NAME/issues)

</div>

---

## 📖 About the Project

**TradeVista** is a full-stack stock trading platform where users can explore a marketing website, sign up, and use a trading dashboard to manage their watchlist, place buy/sell orders, and track holdings, positions and funds.

The product experience is inspired by popular Indian discount-broking platforms, but it is an independent project with its own design, codebase and architecture. It was built to demonstrate end-to-end web development: responsive UI, REST APIs, database design, authentication and cloud deployment.

---

## ✨ Features

### 🌍 Marketing Website
- Home, About, Products, Pricing and Support pages
- Fully responsive layout for mobile, tablet and desktop
- Clean, fast-loading React components with reusable sections

### 📊 Trading Dashboard
- **Watchlist**: track stocks with live-style price, change and percentage
- **Buy / Sell Window**: place orders with quantity and price
- **Orders**: view all placed orders
- **Holdings**: long-term investments with P&L
- **Positions**: open positions with day-wise P&L
- **Funds**: available margin and balance overview
- **Summary**: portfolio snapshot with total investment and current value
- Visual charts for portfolio and stock data

### 🔐 Authentication and Security
- User signup and login
- Password hashing and token-based authentication (JWT)
- Protected routes for the dashboard
- Environment-variable based secrets

### ⚙️ Backend
- RESTful API built with Node.js and Express
- Database models for users, orders, holdings and positions
- Input validation and centralized error handling
- CORS configured for frontend and dashboard

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | React, HTML5, CSS3, JavaScript (ES6+), React Router |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose |
| **Auth** | JWT, bcrypt |
| **Charts** | Chart.js / react-chartjs-2 |
| **Deployment** | Render / Vercel / MongoDB Atlas |

---

## 📁 Project Structure

```
TradeVista/
├── frontend/          # Marketing website (React)
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── App.js
│
├── dashboard/         # Trading dashboard (React)
│   ├── public/
│   └── src/
│       ├── components/
│       ├── data/
│       └── App.js
│
├── backend/           # REST API (Node + Express)
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── .env
│   └── index.js
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/sanjaygill-ai-ml/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Setup the backend
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:
```env
PORT=3002
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the server:
```bash
npm start
```

### 3. Setup the frontend (marketing website)
```bash
cd frontend
npm install
npm start
```

### 4. Setup the dashboard
```bash
cd dashboard
npm install
npm start
```

| App | Default URL |
|-----|-------------|
| Frontend | http://localhost:3000 |
| Dashboard | http://localhost:3001 |
| Backend API | http://localhost:3002 |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login and receive token |
| GET | `/api/holdings` | Get all holdings |
| GET | `/api/positions` | Get all positions |
| GET | `/api/orders` | Get all orders |
| POST | `/api/orders` | Place a new buy/sell order |

> Update this table to match your actual routes.

---

## ☁️ Deployment

| Service | Platform | Link |
|---------|----------|------|
| Frontend | Vercel / Render | [Live](YOUR_FRONTEND_LINK) |
| Dashboard | Vercel / Render | [Live](YOUR_DASHBOARD_LINK) |
| Backend API | Render | [Live](YOUR_BACKEND_LINK) |
| Database | MongoDB Atlas | Cloud hosted |

**Deployment notes**
- Set all environment variables (`MONGO_URL`, `JWT_SECRET`, `PORT`) on the hosting platform.
- Update the API base URL in the frontend and dashboard to point to the deployed backend.
- Allow the deployed frontend origins in the backend CORS configuration.

---

## 📸 Screenshots

| Home Page | Dashboard |
|-----------|-----------|
| ![Home](screenshots/home.png) | ![Dashboard](screenshots/dashboard.png) |

| Buy / Sell Window | Holdings |
|-------------------|----------|
| ![Order](screenshots/order.png) | ![Holdings](screenshots/holdings.png) |

> Add your screenshots to a `screenshots/` folder.

---

## 🧠 What I Learned

- Building multi-app React architecture (website and dashboard)
- Designing REST APIs with Express and MongoDB
- Implementing secure authentication with JWT
- State management and data flow in React
- Deploying full-stack apps and handling CORS and environment configuration

---

## 🔮 Future Improvements

- Real-time market data using WebSockets
- Interactive candlestick charts
- Order history export (CSV / PDF)
- Dark mode
- Price alerts and notifications

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m "Add AmazingFeature"`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## ⚠️ Disclaimer

This project is built for **educational and portfolio purposes only**. It uses simulated data and does not execute real trades or handle real money. It is not affiliated with any brokerage or financial institution.

---

## 👨‍💻 Author

**Sanjay Anuragi**

[![GitHub](https://img.shields.io/badge/GitHub-sanjaygill--ai--ml-181717?logo=github)](https://github.com/sanjaygill-ai-ml)

⭐ If you found this project useful, please give it a star!
