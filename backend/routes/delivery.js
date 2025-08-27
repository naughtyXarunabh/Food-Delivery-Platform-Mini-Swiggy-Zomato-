const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { DeliveryPartner, Order } = require('../models');
const router = express.Router();

// Delivery partner login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const partner = await DeliveryPartner.findOne({ where: { email } });
    if (!partner || !await bcrypt.compare(password, partner.password)) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { partnerId: partner.id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, partner: { id: partner.id, name: partner.name } });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get available orders
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { status: 'ready', deliveryPartnerId: null },
      include: ['restaurant'],
      order: [['createdAt', 'ASC']]
    });
    
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
