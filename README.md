# Food Delivery Platform (Mini Swiggy/Zomato)

A full-stack food delivery application built with Node.js, React, and PostgreSQL/MongoDB.

## Features

- 🍽️ Browse restaurants & menus
- 📱 Place orders with live order tracking
- 🚗 Delivery partner login and management
- 📊 Admin commission reports and analytics

## Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: React.js
- **Database**: PostgreSQL (primary) / MongoDB (alternative)
- **Real-time**: Socket.io for live order tracking
- **Authentication**: JWT

## Project Structure

```
food-delivery-platform/
├── backend/                 # Node.js API server
├── frontend/               # React application
├── database/              # Database schemas and migrations
├── docs/                  # Documentation
└── docker-compose.yml     # Docker setup
```

## Quick Start

1. Clone and install dependencies:
```bash
cd food-delivery-platform
npm run install-all
```

2. Set up environment variables:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Start the development servers:
```bash
npm run dev
```

## API Endpoints

### Customer APIs
- `GET /api/restaurants` - Browse restaurants
- `GET /api/restaurants/:id/menu` - Get restaurant menu
- `POST /api/orders` - Place order
- `GET /api/orders/:id/track` - Track order

### Delivery Partner APIs
- `POST /api/delivery/login` - Delivery partner login
- `GET /api/delivery/orders` - Available orders
- `PUT /api/delivery/orders/:id/accept` - Accept order

### Admin APIs
- `GET /api/admin/reports/commission` - Commission reports
- `GET /api/admin/analytics` - Platform analytics

## License

MIT
