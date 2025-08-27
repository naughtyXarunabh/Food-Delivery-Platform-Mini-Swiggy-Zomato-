const express = require('express');
const { Op } = require('sequelize');
const { Restaurant, MenuItem } = require('../models');
const router = express.Router();

// Get all restaurants with filters
router.get('/', async (req, res) => {
  try {
    const { 
      latitude, 
      longitude, 
      cuisine, 
      rating, 
      search, 
      sortBy = 'rating',
      page = 1,
      limit = 20 
    } = req.query;

    let whereClause = { isActive: true };
    let order = [['rating', 'DESC']];

    // Filter by cuisine
    if (cuisine) {
      whereClause.cuisine = { [Op.iLike]: `%${cuisine}%` };
    }

    // Filter by minimum rating
    if (rating) {
      whereClause.rating = { [Op.gte]: parseFloat(rating) };
    }

    // Search by name or cuisine
    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { cuisine: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    // Sorting
    switch (sortBy) {
      case 'rating':
        order = [['rating', 'DESC']];
        break;
      case 'deliveryTime':
        order = [['deliveryTime', 'ASC']];
        break;
      case 'deliveryFee':
        order = [['deliveryFee', 'ASC']];
        break;
      default:
        order = [['rating', 'DESC']];
    }

    const offset = (page - 1) * limit;

    const restaurants = await Restaurant.findAndCountAll({
      where: whereClause,
      order,
      limit: parseInt(limit),
      offset: parseInt(offset),
      attributes: [
        'id', 'name', 'description', 'cuisine', 'address',
        'image', 'rating', 'totalReviews', 'deliveryTime',
        'deliveryFee', 'minimumOrder', 'isOpen'
      ]
    });

    // Calculate distance if coordinates provided
    if (latitude && longitude) {
      restaurants.rows = restaurants.rows.map(restaurant => {
        const distance = calculateDistance(
          parseFloat(latitude),
          parseFloat(longitude),
          parseFloat(restaurant.latitude),
          parseFloat(restaurant.longitude)
        );
        return {
          ...restaurant.toJSON(),
          distance: Math.round(distance * 100) / 100 // Round to 2 decimal places
        };
      });

      // Sort by distance if requested
      if (sortBy === 'distance') {
        restaurants.rows.sort((a, b) => a.distance - b.distance);
      }
    }

    res.json({
      restaurants: restaurants.rows,
      totalCount: restaurants.count,
      currentPage: parseInt(page),
      totalPages: Math.ceil(restaurants.count / limit)
    });
  } catch (error) {
    console.error('Get restaurants error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get restaurant by ID with menu
router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findByPk(req.params.id, {
      include: [{
        model: MenuItem,
        as: 'menuItems',
        where: { isAvailable: true },
        required: false,
        order: [['category', 'ASC'], ['name', 'ASC']]
      }]
    });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    if (!restaurant.isActive) {
      return res.status(400).json({ message: 'Restaurant is not active' });
    }

    res.json({ restaurant });
  } catch (error) {
    console.error('Get restaurant error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get restaurant menu
router.get('/:id/menu', async (req, res) => {
  try {
    const { category } = req.query;
    
    let whereClause = { 
      restaurantId: req.params.id,
      isAvailable: true 
    };

    if (category) {
      whereClause.category = category;
    }

    const menuItems = await MenuItem.findAll({
      where: whereClause,
      order: [['category', 'ASC'], ['name', 'ASC']]
    });

    // Group by category
    const groupedMenu = menuItems.reduce((acc, item) => {
      const category = item.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {});

    res.json({ menu: groupedMenu });
  } catch (error) {
    console.error('Get menu error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get menu categories for a restaurant
router.get('/:id/categories', async (req, res) => {
  try {
    const categories = await MenuItem.findAll({
      where: { 
        restaurantId: req.params.id,
        isAvailable: true 
      },
      attributes: ['category'],
      group: ['category'],
      order: [['category', 'ASC']]
    });

    res.json({ 
      categories: categories.map(item => item.category) 
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Helper function to calculate distance between two coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c; // Distance in kilometers
  return distance;
}

module.exports = router;
