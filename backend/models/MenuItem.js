module.exports = (sequelize, DataTypes) => {
  const MenuItem = sequelize.define('MenuItem', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    restaurantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'restaurants',
        key: 'id'
      }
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
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false
    },
    image: {
      type: DataTypes.STRING
    },
    isVegetarian: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isVegan: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isGlutenFree: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    spiceLevel: {
      type: DataTypes.ENUM('mild', 'medium', 'hot', 'extra-hot'),
      defaultValue: 'mild'
    },
    preparationTime: {
      type: DataTypes.INTEGER, // in minutes
      defaultValue: 15
    },
    calories: {
      type: DataTypes.INTEGER
    },
    ingredients: {
      type: DataTypes.TEXT
    },
    isAvailable: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    discount: {
      type: DataTypes.DECIMAL(5, 2), // percentage
      defaultValue: 0
    }
  }, {
    tableName: 'menu_items',
    timestamps: true,
    indexes: [
      {
        fields: ['restaurantId']
      },
      {
        fields: ['category']
      },
      {
        fields: ['price']
      }
    ]
  });

  return MenuItem;
};
