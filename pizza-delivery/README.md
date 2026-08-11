# OIBSIP/WebDev-L3-PizzaDelivery

Full-stack pizza ordering and inventory management platform, built for the Oasis Infobyte
Web Development & Designing internship (Level 3).

## Tech Stack
- **Frontend:** React 18 (Vite), React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Payments:** Razorpay (test mode)
- **Email:** Nodemailer (verification, password reset, low-stock alerts)
- **Scheduled jobs:** node-cron (hourly low-stock sweep)

## Features
**User side:** registration + email verification, JWT login, forgot/reset password,
4-step custom pizza builder (base → sauce → cheese → vegetables), order summary,
Razorpay checkout (test mode), order status polling (Order Received → In Kitchen →
Sent to Delivery).

**Admin side:** separate admin login, inventory dashboard (view + manually update stock),
automatic stock decrement per order, automated low-stock email alerts (real-time + hourly
cron sweep), order management panel with status updates.

## Project Structure
```
backend/
  config/db.js            MongoDB connection
  models/                 User, Admin, Order, Inventory, PizzaOption
  middleware/authMiddleware.js   JWT guards (protectUser / protectAdmin)
  controllers/            auth, admin, pizza, order/payment logic
  routes/                 Express route definitions
  utils/sendEmail.js      Nodemailer wrapper
  utils/cron.js           Hourly low-stock email sweep
  seed/seed.js            Seeds pizza options, inventory, default admin
  server.js               App entry point

frontend/
  src/pages/              All route-level pages (user + admin)
  src/components/         Navbar, ProtectedRoute, AdminRoute
  src/context/AuthContext.jsx   User + admin auth state
  src/api/axios.js        Axios instance with token interceptor
```

## Setup

### Backend
```bash
cd backend
cp .env.example .env      # fill in MongoDB URI, JWT secret, SMTP creds, Razorpay TEST keys
npm install
node seed/seed.js         # seeds pizza options, inventory stock, and a default admin
npm run dev                # starts on http://localhost:5000
```
Default admin (created by the seed script): `admin@pizzadelivery.com` / `Admin@12345`
— change the password after first login in production use.

### Frontend
```bash
cd frontend
npm install
npm run dev                # starts on http://localhost:5173
```

## Razorpay Test Mode
Use Razorpay's published test card (any future expiry, any CVV) or simply click
**Success** in the test checkout popup to simulate a completed payment — no real money
is involved. Get free test API keys at https://dashboard.razorpay.com (Test Mode toggle).

## Notes on the "real-time" requirements
- Order status updates are delivered via **polling** (frontend dashboard re-fetches every
  10s) rather than WebSockets, per the task's "use polling or WebSockets" option.
- Low-stock alerts fire twice: immediately after any order that drops an item below the
  threshold, and again via an hourly `node-cron` sweep as a safety net for items that
  were restocked and dropped again, or never ordered but still trending low.

## Security notes
- Passwords are hashed with bcrypt (never stored in plain text).
- JWTs are scoped by role (`user` / `admin`) — a user token cannot access admin routes
  and vice versa, enforced in `middleware/authMiddleware.js`.
- Razorpay payments are verified server-side via HMAC signature check before being
  marked "paid" — the frontend "Success" click alone does not confirm an order.
