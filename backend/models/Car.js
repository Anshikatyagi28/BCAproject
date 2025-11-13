import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Car = sequelize.define('Car', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 100]
    }
  },
  brand: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 50]
    }
  },
  model: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      len: [1, 50]
    }
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 1900,
      max: new Date().getFullYear() + 1
    }
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  originalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    validate: {
      min: 0
    }
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isUrl: true
    }
  },
  images: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  fuelType: {
    type: DataTypes.ENUM('Petrol', 'Diesel', 'Electric', 'Hybrid'),
    allowNull: false,
    defaultValue: 'Petrol'
  },
  transmission: {
    type: DataTypes.ENUM('Manual', 'Automatic'),
    allowNull: false,
    defaultValue: 'Automatic'
  },
  seats: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 5,
    validate: {
      min: 1,
      max: 9
    }
  },
  doors: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 2,
      max: 5
    }
  },
  luggage: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 0
    }
  },
  mileage: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 0
    }
  },
  range: {
    type: DataTypes.STRING,
    allowNull: true
  },
  acceleration: {
    type: DataTypes.STRING,
    allowNull: true
  },
  topSpeed: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 0
    }
  },
  features: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  },
  specifications: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: {}
  },
  rating: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: true,
    defaultValue: 0,
    validate: {
      min: 0,
      max: 5
    }
  },
  reviewCount: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  available: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  location_id: {
  type: DataTypes.INTEGER,
  allowNull: false,
  references: {
    model: 'locations',
    key: 'id'
  },
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
},
 category: {
    type: DataTypes.ENUM('economy', 'compact', 'midsize', 'fullsize', 'luxury', 'suv', 'van', 'convertible', 'sports'),
    allowNull: false,
    defaultValue: 'economy'
  },
  status: {
    type: DataTypes.ENUM('active', 'maintenance', 'retired'),
    allowNull: false,
    defaultValue: 'active'
  }
}, {
  tableName: 'cars',
  indexes: [
    {
      fields: ['brand']
    },
    {
      fields: ['category']
    },
    {
      fields: ['fuelType']
    },
    {
      fields: ['available']
    },
    {
      fields: ['locationId']
    },
    {
      fields: ['price']
    }
  ]
});

// Instance methods
Car.prototype.getFullName = function() {
  return `${this.year} ${this.brand} ${this.name}`;
};

Car.prototype.isAvailableForDates = function(startDate, endDate) {
  // This would need to check against existing bookings
  // For now, just return the available status
  return this.available;
};

Car.prototype.calculateTotalPrice = function(days) {
  return parseFloat(this.price) * days;
};

export default Car;
