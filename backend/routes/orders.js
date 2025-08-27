const express = require('express');
const { body, validationResult } = require('express-validator');
const { Order, OrderItem, Restaurant, MenuItem, User, DeliveryPartner } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Create new order
router.post('/', authenticateToken, [
  body('restaurantId').isUUID().withMessage('Valid restaurant ID is required'),
  body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  body('deliveryAddress').notEmpty().withMessage('Delivery address is required'),
  body('deliveryLatitude').isFloat().withMessage('Valid delivery latitude is required'),
  body('deliveryLongitude').isFloat().withMessage('Valid delivery longitude is required'),
  body('paymentMethod').isIn(['cash', 'card', 'upi', 'wallet']).withMessage('Valid payment method is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      restaurantId,
      items,
      deliveryAddress,
      deliveryLatitude,
      deliveryLongitude,
      paymentMethod,
      specialInstructions
    } = req.body;

    // Verify restaurant exists and is active
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant || !restaurant.isActive || !restaurant.isOpen) {
      return res.status(400).json({ message: 'Restaurant is not available' });
    }

    // Validate menu items and calculate totals
    let subtotal = 0;
    const validatedItems = [];

    for (const item of items) {
      const menuItem = await MenuItem.findByPk(item.menuItemId);
      if (!menuItem || !menuItem.isAvailable || menuItem.restaurantId !== restaurantId) {
        return res.status(400).json({ 
          message: `Menu item ${item.menuItemId} is not available` 
        });
      }

      const itemSubtotal = parseFloat(menuItem.price) * item.quantity;
      subtotal += itemSubtotal;

      validatedItems.push({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: menuItem.price,
        subtotal: itemSubtotal,
        specialInstructions: item.specialInstructions,
        customizations: item.customizations
      });
    }

    // Check minimum order amount
    if (subtotal < restaurant.minimumOrder) {
      return res.status(400).json({ 
        message: `Minimum order amount is ₹${restaurant.minimumOrder}` 
      });
    }

    // Calculate fees and total
    const deliveryFee = restaurant.deliveryFee;
    const tax = subtotal * 0.05; // 5% tax
    const total = subtotal + deliveryFee + tax;
    const commission = subtotal * (restaurant.commissionRate / 100);

    // Generate order number
    const orderNumber = `ORD${Date.now()}${Math.floor(Math.random() * 1000)}`;

    // Calculate estimated delivery time
    const estimatedDeliveryTime = new Date();
    estimatedDeliveryTime.setMinutes(
      estimatedDeliveryTime.getMinutes() + restaurant.deliveryTime
    );

    // Create order
    const order = await Order.create({
      orderNumber,
      userId: req.user.userId,
      restaurantId,
      subtotal,
      deliveryFee,
      tax,
      total,
      commission,
      paymentMethod,
      deliveryAddress,
      deliveryLatitude,
      deliveryLongitude,
      estimatedDeliveryTime,
      specialInstructions,
      status: 'pending'
    });

    // Create order items
    for (const item of validatedItems) {
      await OrderItem.create({
        orderId: order.id,
        ...item
      });
    }

    // Fetch complete order with items
    const completeOrder = await Order.findByPk(order.id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{
            model: MenuItem,
            as: 'menuItem',
            attributes: ['name', 'image']
          }]
        },
        {
          model: Restaurant,
          as: 'restaurant',
          attributes: ['name', 'address', 'phone']
        }
      ]
    });

    res.status(201).json({
      message: 'Order placed successfully',
      order: completeOrder
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error while placing order' });
  }
});

// Get user orders
router.get('/my-orders', authenticateToken, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    let whereClause = { userId: req.user.userId };
    if (status) {
      whereClause.status = status;
    }

    const offset = (page - 1) * limit;

    const orders = await Order.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{
            model: MenuItem,
            as: 'menuItem',
            attributes: ['name', 'image']
          }]
        },
        {
          model: Restaurant,
          as: 'restaurant',
          attributes: ['name', 'image', 'address']
        },
        {
          model: DeliveryPartner,
          as: 'deliveryPartner',
          attributes: ['name', 'phone', 'vehicleNumber'],
          required: false
        }
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      orders: orders.rows,
      totalCount: orders.count,
      currentPage: parseInt(page),
      totalPages: Math.ceil(orders.count / limit)
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get order by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.userId 
      },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{
            model: MenuItem,
            as: 'menuItem',
            attributes: ['name', 'image', 'description']
          }]
        },
        {
          model: Restaurant,
          as: 'restaurant',
          attributes: ['name', 'image', 'address', 'phone']
        },
        {
          model: DeliveryPartner,
          as: 'deliveryPartner',
          attributes: ['name', 'phone', 'vehicleNumber', 'currentLatitude', 'currentLongitude'],
          required: false
        }
      ]
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Track order (real-time endpoint)
router.get('/:id/track', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.userId 
      },
      include: [{
        model: DeliveryPartner,
        as: 'deliveryPartner',
        attributes: ['name', 'phone', 'vehicleNumber', 'currentLatitude', 'currentLongitude'],
        required: false
      }],
      attributes: ['id', 'orderNumber', 'status', 'estimatedDeliveryTime', 'actualDeliveryTime']
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ 
      tracking: {
        orderId: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
        estimatedDeliveryTime: order.estimatedDeliveryTime,
        actualDeliveryTime: order.actualDeliveryTime,
        deliveryPartner: order.deliveryPartner
      }
    });
  } catch (error) {
    console.error('Track order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel order
router.put('/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.userId 
      }
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order can be cancelled
    if (!['pending', 'confirmed'].includes(order.status)) {
      return res.status(400).json({ 
        message: 'Order cannot be cancelled at this stage' 
      });
    }

    await order.update({ status: 'cancelled' });

    res.json({ 
      message: 'Order cancelled successfully',
      order 
    });
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Rate order
router.put('/:id/rate', authenticateToken, [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('review').optional().isLength({ max: 500 }).withMessage('Review must be less than 500 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { rating, review } = req.body;

    const order = await Order.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.userId,
        status: 'delivered'
      }
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found or not delivered' });
    }

    if (order.rating) {
      return res.status(400).json({ message: 'Order already rated' });
    }

    await order.update({ rating, review });

    res.json({ 
      message: 'Order rated successfully',
      order 
    });
  } catch (error) {
    console.error('Rate order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
