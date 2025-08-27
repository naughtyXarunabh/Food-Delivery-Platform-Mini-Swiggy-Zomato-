const express = require('express');
const { Order, Restaurant } = require('../models');
const { Op } = require('sequelize');
const router = express.Router();

// Get commission reports
router.get('/reports/commission', async (req, res) => {
  try {
    const { startDate, endDate, restaurantId } = req.query;
    
    let whereClause = { status: 'delivered' };
    
    if (startDate && endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }
    
    if (restaurantId) {
      whereClause.restaurantId = restaurantId;
    }

    const orders = await Order.findAll({
      where: whereClause,
      include: [{
        model: Restaurant,
        as: 'restaurant',
        attributes: ['name']
      }],
      attributes: ['id', 'total', 'commission', 'createdAt', 'restaurantId']
    });

    const totalCommission = orders.reduce((sum, order) => sum + parseFloat(order.commission), 0);
    
    res.json({
      orders,
      totalCommission,
      totalOrders: orders.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
