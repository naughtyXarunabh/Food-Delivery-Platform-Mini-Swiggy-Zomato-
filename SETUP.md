# Food Delivery Platform Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Quick Setup

1. **Install dependencies:**
```bash
npm run install-all
```

2. **Set up environment variables:**
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your database credentials

# Frontend  
cp frontend/.env.example frontend/.env
```

3. **Set up database:**
```bash
# Create PostgreSQL database
createdb food_delivery

# Run migrations
cd backend
npm run migrate
npm run seed
```

4. **Start development servers:**
```bash
npm run dev
```

## Manual Setup

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env file
npm run migrate
npm run seed
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Docker Setup (Alternative)

```bash
docker-compose up -d
```

## Default URLs

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Documentation: http://localhost:5000/api-docs

## Test Accounts

### Customer
- Email: customer@test.com
- Password: password123

### Admin
- Email: admin@test.com  
- Password: admin123

### Delivery Partner
- Email: delivery@test.com
- Password: delivery123

## Features Implemented

✅ User authentication (register/login)
✅ Browse restaurants & menus
✅ Add items to cart
✅ Place orders
✅ Real-time order tracking
✅ Delivery partner login
✅ Admin commission reports
✅ Responsive design

## Next Steps

1. Add payment gateway integration
2. Implement push notifications
3. Add restaurant owner dashboard
4. Implement advanced search & filters
5. Add order history & analytics
