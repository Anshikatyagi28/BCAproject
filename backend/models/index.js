import User from './User.js';
import Car from './Car.js';
import Location from './Location.js';
import Booking from './Booking.js';

// Associations

// User has many Bookings
User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Car has many Bookings
Car.hasMany(Booking, { foreignKey: 'carId', as: 'bookings' });
Booking.belongsTo(Car, { foreignKey: 'carId', as: 'car' });

// Location has many Bookings as pickup location
Location.hasMany(Booking, { foreignKey: 'pickupLocationId', as: 'pickupBookings' });
Booking.belongsTo(Location, { foreignKey: 'pickupLocationId', as: 'pickupLocation' });

// Location has many Bookings as dropoff location
Location.hasMany(Booking, { foreignKey: 'dropoffLocationId', as: 'dropoffBookings' });
Booking.belongsTo(Location, { foreignKey: 'dropoffLocationId', as: 'dropoffLocation' });

// Location has many Cars
Location.hasMany(Car, { foreignKey: 'locationId', as: 'cars' });
Car.belongsTo(Location, { foreignKey: 'locationId', as: 'location' });

export {
  User,
  Car,
  Location,
  Booking
};
