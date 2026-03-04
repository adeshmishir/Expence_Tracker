# Expenso - Full Stack Expense Tracker

A premium, modern expense tracking web application built with the MERN stack (MongoDB, Express, React, Node.js) + Vite + Tailwind CSS.

## Features

- **Authentication**: JWT based Login & Registration.
- **Dashboards**: Responsive overview with stats and charts.
- **Transactions**: CRUD operations for Income and Expenses.
- **Real-time Currency**: Converts amounts to USD & EUR using live exchange rates.
- **Visuals**: Premium glassmorphism UI, Recharts integration, and Framer Motion animations.

## Tech Stack

- **Frontend**: Vite + React, Tailwind CSS, Recharts, Framer Motion, Axios, Lucide Icons.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, Bcrypt.js.

## Prerequisites

- Node.js installed
- Local MongoDB or MongoDB Atlas URI

## Getting Started

### 1. Backend Setup

```bash
cd backend
npm install
# Update .env with your MongoDB URI and JWT Secret
# Run server
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
# Run vite
npm run dev
```

### 3. Usage

- Go to `http://localhost:5173/register` to create an account.
- Login to access your dashboard.
- Start adding transactions!
