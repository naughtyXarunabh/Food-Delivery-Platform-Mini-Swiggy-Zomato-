module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    orderNumber: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    restaurantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'restaurants',
        key: 'id'
      }
    },
    deliveryPartnerId: {
      type: DataTypes.UUID,
      references: {
        model: 'delivery_partners',
        key: 'id'
      }
    },
    status: {
      type: DataTypes.ENUM(
        'pending',
        'confirmed',
        'preparing',
        'ready',
        'picked_up',
        'on_the_way',
        'delivered',
        'cancelled'
      ),
      defaultValue: 'pending'
    },
    subtotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    deliveryFee: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    tax: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    discount: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    commission: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    paymentMethod: {
      type: DataTypes.ENUM('cash', 'card', 'upi', 'wallet'),
      allowNull: false
    },
    paymentStatus: {
      type: DataTypes.ENUM('pending', 'paid', 'failed', 'refunded'),
      defaultValue: 'pending'
    },
    deliveryAddress: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    deliveryLatitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: false
    },
    deliveryLongitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: false
    },
    estimatedDeliveryTime: {
      type: DataTypes.DATE
    },
    actualDeliveryTime: {
      type: DataTypes.DATE
    },
    specialInstructions: {
      type: DataTypes.TEXT
    },
    rating: {
      type: DataTypes.INTEGER,
      validate: {
        min: 1,
        max: 5
      }
    },
    review: {
      type: DataTypes.TEXT
    }
  }, {
    tableName: 'orders',
    timestamps: true,
    indexes: [
      {
        fields: ['userId']
      },
      {
        fields: ['restaurantId']
      },
      {
        fields: ['deliveryPartnerId']
      },
      {
        fields: ['status']
      },
      {
        fields: ['orderNumber']
      }
    ]
  });

  return Order;
};
