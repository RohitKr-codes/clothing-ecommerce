# Clothing E-Commerce (Full-Stack Assignment)

**Author:** Rohit Kumar Rai  
**Project:** clothing-ecommerce (Frontend: React + Vite, Backend: Express + Sequelize + SQLite/MySQL-compatible)  
**Purpose:** Implementation of the Pasovit Backend Developer assignment — full e-commerce flow with guest & user cart, mock checkout and email confirmation.

---

## Live demo & submission
- **Assignment reference:** https://dour-blade-da4.notion.site/Pasovit-Backend-Developer-Assignment-Reference-Document-2b9573730b5a8091b294cf13ea2b0e14  
- **Assignment file:** https://drive.google.com/file/d/1WpCJp27TFSoSGOByzCI6411hBk0NShgI/view?usp=sharing  
- **Submission form:** https://forms.ccbp.in/form/interview-process-status?round=assignment&job_id=acecec57-b929-4e95-b387-8b9802efc8dd

---

## Overview

A full-stack e-commerce application for a fictional clothing brand that supports:

- User registration & login (JWT via HTTP-only cookies)
- Product browsing with search, filters, and pagination
- Shopping cart for both guests (localStorage) and authenticated users (database)
- Cart merge on login (guest → server)
- Mock checkout that saves orders and triggers an order confirmation email (Nodemailer)
- Clean REST API endpoints for products, cart, orders and auth
- Seed script with demo products (20+)

This submission focuses on robust backend logic, secure authentication, and reliable full-stack integration while keeping the frontend responsive and presentable.

---

## Repo structure
clothing-ecommerce/
├── backend/ # Express + Sequelize (SQLite / MySQL)
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── seed/
│ ├── server.js
│ └── .env.example
├── frontend/ # React + Vite
│ ├── public/
│ ├── src/
│ ├── package.json
│ └── vite.config.mjs
└── README.md


---

## Quick start (development — VS Code terminal)

> **Prerequisites:** Node.js (v18+), npm, git. No global packages required.

### Backend
```bash
# from project root
cd backend

# install dependencies
npm install

# create .env from template and update values
cp .env.example .env
# edit .env: PORT, DB connection (for SQLite path or MySQL URI), JWT_SECRET, EMAIL_USER, EMAIL_PASS, CLIENT_URL=http://localhost:5173

# seed products (creates DB and products) — runs once
npm run seed

# start backend (nodemon recommended)
npm run dev
# server runs at http://localhost:5000 (configurable)

Frontend
# from project root
cd frontend

# install dependencies
npm install

# optional: set API base in frontend/.env
# VITE_API_BASE=http://localhost:5000/api

# start dev server
npm run dev
# frontend runs at http://localhost:5173


Test flow (smoke test)

Open http://localhost:5173 (frontend).

Browse products, add items to cart as guest (localStorage).

Register / Login.

After login, guest cart merges into server cart automatically.

Visit /cart → checkout → place order.

Check backend logs / Mailtrap to verify order email.

Important endpoints (example)

POST /api/auth/register — register user

POST /api/auth/login — login (HTTP-only cookie)

GET /api/products — list (filters, pagination)

GET /api/products/:id — single product

POST /api/cart/add — add to cart (authenticated)

POST /api/cart/merge — merge guest cart (authenticated)

GET /api/cart — get user cart

POST /api/orders — place order (sends email)

Notes on security & design

Passwords hashed with bcryptjs.

JWT stored as HTTP-only secure cookie (server sets cookie, axios uses withCredentials).

CORS configured to allow credentials from the frontend origin.

Cart merge implemented server-side to avoid race conditions.

Email send via Nodemailer (use Mailtrap for safe testing).

Deployment (recommended)

Frontend: Vercel or Netlify (connect GitHub repo; build: npm run build in /frontend).

Backend: Render / Railway / Heroku (set .env values, connect DB). For production DB use MySQL/Postgres or MongoDB (switch models accordingly).

I can provide GitHub Action workflow or a step-by-step Vercel/Render guide on request.

What I implemented (highlights)

Responsive, modern UI (React + Vite)

Guest cart persisted in localStorage

Robust cart merge endpoint to sync guest → user on login

Order persistence with order confirmation email

Sequelize schema with User, Product, Cart, CartItem, Order

Contact

Rohit Kumar Rai — Repo owner / author.
If you want a one-click deploy script (GitHub Actions, Vercel auto-deploy), I can add it.