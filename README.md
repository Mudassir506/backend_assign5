# Luxe Store - Full Stack React Application

A beautiful e-commerce style application with a Node.js/Express backend API and React.js frontend.

![Tech Stack](https://img.shields.io/badge/React-18.2.0-blue) ![Express](https://img.shields.io/badge/Express-4.18.2-green) ![Node](https://img.shields.io/badge/Node.js-18+-brightgreen)

## 📁 Project Structure

```
├── backend/
│   ├── package.json      # Backend dependencies
│   └── server.js         # Express API server
├── frontend/
│   ├── public/
│   │   └── index.html    # HTML template
│   ├── src/
│   │   ├── App.js        # Main React component
│   │   ├── index.js      # React entry point
│   │   └── index.css     # Styles
│   └── package.json      # Frontend dependencies
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation & Running

#### Step 1: Start the Backend Server

```bash
cd backend
npm install
npm start
```

The API will run on `http://localhost:5000`

#### Step 2: Start the Frontend (in a new terminal)

```bash
cd frontend
npm install
npm start
```

The React app will run on `http://localhost:3000`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API welcome message |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| GET | `/api/products?category=Electronics` | Filter by category |
| GET | `/api/categories` | Get all categories |
| GET | `/api/users` | Get all users |
| GET | `/api/stats` | Get statistics |

## ✨ Features

- **Backend (Express.js)**
  - RESTful API endpoints
  - CORS enabled for frontend communication
  - Sample product and user data
  - Category filtering
  - Statistics endpoint

- **Frontend (React.js)**
  - Modern dark theme UI with gold accents
  - Responsive design
  - API integration with fetch
  - Category filtering
  - Loading and error states
  - Animated product cards

## 🎨 UI Features

- Beautiful dark theme with golden accents
- Playfair Display & Outfit fonts
- Smooth animations and transitions
- Responsive grid layout
- Product cards with hover effects
- Stats dashboard
- Category filters

## 🛠 Technologies Used

**Backend:**
- Node.js
- Express.js
- CORS

**Frontend:**
- React 18
- CSS3 (Custom styling)
- Fetch API

---

Made with ❤️ for Jawan Pakistan

