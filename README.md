# ShopEase — MERN E-commerce Practice Project

A beginner-friendly full-stack shopping app built with React, Express, Node.js and MongoDB.

## Features
- Product catalogue loaded from the Express API
- Search and category filtering
- Shopping cart with quantity controls
- User registration and login using bcrypt + JWT
- Cart saved in browser localStorage
- Responsive layout
- MongoDB product seed script
- Deployment-ready environment variable setup

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas account
- npm

## 1. Backend setup
```bash
cd backend
npm install
```
Create `backend/.env` using `.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/shopease
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Seed sample products:
```bash
npm run seed
```
Start API:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

## 2. Frontend setup
Open another terminal:
```bash
cd frontend
npm install
```
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start React:
```bash
npm run dev
```
Open the Vite URL shown in the terminal.

## Demo flow
1. Open the app and browse products.
2. Search or choose a category.
3. Add products to the cart and change quantities.
4. Register an account, then log in.
5. Refresh the page: the cart remains saved in this browser.

## Main API routes
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/products` | List products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Check logged-in user |

## Before submission
- Replace the demo product images/text if your instructor expects original content.
- Test registration/login and product loading locally.
- Add your own screenshots to the submission report.
- Never upload `.env` or real secrets to GitHub.
- Deploy the backend and frontend separately; set `CLIENT_URL` and `VITE_API_URL` to the deployed URLs.
- Do not claim payment processing: this practice project does not collect payments.
