module.exports = (sequelize, DataTypes) => {
  const Restaurant = sequelize.define('Restaurant', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [2, 100]
      }
    },
    description: {
      type: DataTypes.TEXT
    },
    cuisine: {
      type: DataTypes.STRING,
      allowNull: false
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: false
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: false
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      validate: {
        isEmail: true
      }
    },
    image: {
      type: DataTypes.STRING
    },
    rating: {
      type: DataTypes.DECIMAL(2, 1),
      defaultValue: 0,
      validate: {
        min: 0,
        max: 5
      }
    },
    totalReviews: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    deliveryTime: {
      type: DataTypes.INTEGER, // in minutes
      defaultValue: 30
    },
    deliveryFee: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    minimumOrder: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    isOpen: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    openingTime: {
      type: DataTypes.TIME,
      defaultValue: '09:00:00'
    },
    closingTime: {
      type: DataTypes.TIME,
      defaultValue: '23:00:00'
    },
    commissionRate: {
      type: DataTypes.DECIMAL(5, 2), // percentage
      defaultValue: 15.00
    }
  }, {
    tableName: 'restaurants',
    timestamps: true,
    indexes: [
      {
        fields: ['latitude', 'longitude']
      },
      {
        fields: ['cuisine']
      },
      {
        fields: ['rating']
      }
    ]
  });

  return Restaurant;
};
