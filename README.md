# ROOTS STUDIOS – UNISEX SALON & BEAUTY STUDIO
**Location:** Phaltan, Maharashtra, India

A modern luxury 3D interactive web platform featuring an immersive studio experience, real-time booking, service catalogs, and an administrative backend.

---

## Architecture Overview

This project is built using a decoupled client-server architecture:
- `client/` - Frontend built with React, Vite, Tailwind CSS, and Three.js / React Three Fiber.
- `server/` - Backend REST API built with Node.js, Express, and MySQL (mysql2).

---

## Getting Started

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (v24.x recommended)
- **MySQL**: MySQL 8.x or MariaDB (via standard MySQL server or XAMPP)

### 2. Backend Setup
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Configure environment variables
# Copy .env.example to .env and configure your database settings
cp .env.example .env

# Start development server
npm run dev
```
The API server will run at `http://localhost:5000`.

### 3. Frontend Setup
```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start Vite development server
npm run dev
```
The frontend will run at `http://localhost:5173`.
