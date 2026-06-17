# Store Rating Platform

A full-stack web application that allows normal users to rate stores, store owners to view their analytics, and admins to manage the entire platform.

## 🚀 Features

- **Role-Based Access Control:** Three distinct roles: Admin, Store Owner, and Normal User.
- **Admin Dashboard:** Manage all users and stores in the platform (view, edit, delete, sort, filter).
- **Store Owner Dashboard:** View analytics for managed stores, including rating details.
- **User Dashboard:** Browse stores, submit ratings, and update profile information.
- **Secure Authentication:** JWT-based authentication and secure password hashing.

## 🛠️ Technologies Used

### Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL (or chosen DB via Prisma)
- JWT (JSON Web Tokens)
- bcrypt

### Frontend
- React.js (Vite)
- Material UI (MUI)
- Context API for State Management
- Axios

## ⚙️ Getting Started

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the `backend` directory based on your database configuration (e.g., `DATABASE_URL` and `JWT_SECRET`).
4. Run Prisma migrations and generate client:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```
5. Seed the database with initial data (including the admin user):
   ```bash
   npm run seed
   # or node seed.js
   ```
6. Start the backend server:
   ```bash
   npm start
   ```

### 2. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## 🔐 Default Credentials

After seeding the database (`backend/seed.js`), you can log in using the following test accounts. All default accounts use the same password.

**Password for all test accounts:** `Password@123`

### Admin Credentials
- **Email:** `admin@platform.com`
- **Role:** `ADMIN`

### Store Owner Credentials
- **Email 1:** `owner1@example.com`
- **Email 2:** `owner2@example.com`
- **Role:** `STORE_OWNER`

### Normal User Credentials
- **Email 1:** `user1@example.com`
- **Email 2:** `user2@example.com`
- **Role:** `NORMAL`
