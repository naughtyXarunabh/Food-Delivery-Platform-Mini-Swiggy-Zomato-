#!/bin/bash

# Food Delivery Platform - GitHub Upload Script
echo "🚀 Uploading Food Delivery Platform to GitHub..."

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Food Delivery Platform (Mini Swiggy/Zomato)

Features:
✅ Browse restaurants & menus
✅ Place orders + live order tracking  
✅ Delivery partner login
✅ Admin commission reports

Tech Stack:
- Backend: Node.js + Express.js + PostgreSQL
- Frontend: React.js + Material-UI
- Real-time: Socket.io
- Authentication: JWT"

# Add remote repository
git remote add origin https://github.com/naughtyXarunabh/Food-Delivery-Platform-Mini-Swiggy-Zomato-.git

# Push to GitHub
git branch -M main
git push -u origin main

echo "✅ Project uploaded to GitHub successfully!"
echo "🌐 Repository: https://github.com/naughtyXarunabh/Food-Delivery-Platform-Mini-Swiggy-Zomato-"
