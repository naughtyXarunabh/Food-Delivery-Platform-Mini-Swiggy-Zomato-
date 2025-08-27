module.exports = (sequelize, DataTypes) => {
  const DeliveryPartner = sequelize.define('DeliveryPartner', {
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
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [6, 255]
      }
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        len: [10, 15]
      }
    },
    vehicleType: {
      type: DataTypes.ENUM('bike', 'scooter', 'car', 'bicycle'),
      allowNull: false
    },
    vehicleNumber: {
      type: DataTypes.STRING,
      allowNull: false
    },
    licenseNumber: {
      type: DataTypes.STRING,
      allowNull: false
    },
    aadharNumber: {
      type: DataTypes.STRING,
      allowNull: false
    },
    bankAccountNumber: {
      type: DataTypes.STRING
    },
    ifscCode: {
      type: DataTypes.STRING
    },
    currentLatitude: {
      type: DataTypes.DECIMAL(10, 8)
    },
    currentLongitude: {
      type: DataTypes.DECIMAL(11, 8)
    },
    isOnline: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isAvailable: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    rating: {
      type: DataTypes.DECIMAL(2, 1),
      defaultValue: 0,
      validate: {
        min: 0,
        max: 5
      }
    },
    totalDeliveries: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    totalEarnings: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    profileImage: {
      type: DataTypes.STRING
    },
    documentsUploaded: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    lastActiveAt: {
      type: DataTypes.DATE
    }
  }, {
    tableName: 'delivery_partners',
    timestamps: true,
    indexes: [
      {
        fields: ['email']
      },
      {
        fields: ['phone']
      },
      {
        fields: ['isOnline', 'isAvailable']
      },
      {
        fields: ['currentLatitude', 'currentLongitude']
      }
    ]
  });

  return DeliveryPartner;
};
