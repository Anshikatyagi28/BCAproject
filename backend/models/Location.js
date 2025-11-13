import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Location = sequelize.define(
  'Location',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100],
      },
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [5, 255],
      },
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100],
      },
    },
    state: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        len: [2, 100],
      },
    },
    zipCode: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        len: [3, 20],
      },
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'USA',
      validate: {
        notEmpty: true,
        len: [2, 100],
      },
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true,
      validate: {
        min: -90,
        max: 90,
      },
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
      validate: {
        min: -180,
        max: 180,
      },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        is: /^[\+]?[1-9][\d]{0,15}$/,
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },
    operatingHours: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {
        monday: { open: '08:00', close: '18:00' },
        tuesday: { open: '08:00', close: '18:00' },
        wednesday: { open: '08:00', close: '18:00' },
        thursday: { open: '08:00', close: '18:00' },
        friday: { open: '08:00', close: '18:00' },
        saturday: { open: '09:00', close: '16:00' },
        sunday: { open: '10:00', close: '14:00' },
      },
    },
    amenities: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_active', // maps JS camelCase → DB snake_case
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'locations',
    underscored: true, // ✅ automatically maps camelCase → snake_case
    indexes: [
      { fields: ['city'] },
      { fields: ['state'] },
      { fields: ['country'] },
      { fields: ['is_active'] }, // 👈 fixed column name
    ],
    timestamps: true, // automatically adds created_at / updated_at
  }
);

// --------------------
// Instance Methods
// --------------------

Location.prototype.getFullAddress = function () {
  const parts = [this.address, this.city, this.state, this.zipCode, this.country];
  return parts.filter((part) => part).join(', ');
};

Location.prototype.isOpen = function (dateTime) {
  const day = dateTime.toLocaleString('en-US', { weekday: 'long' }).toLowerCase();
  const time = dateTime.toTimeString().slice(0, 5); // HH:MM format

  const hours = this.operatingHours?.[day];
  if (!hours) return false;

  return time >= hours.open && time <= hours.close;
};

Location.prototype.getDistance = function (lat, lng) {
  if (!this.latitude || !this.longitude) return null;

  const R = 3959; // Earth's radius in miles
  const dLat = ((lat - parseFloat(this.latitude)) * Math.PI) / 180;
  const dLng = ((lng - parseFloat(this.longitude)) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((parseFloat(this.latitude) * Math.PI) / 180) *
      Math.cos((lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export default Location;
