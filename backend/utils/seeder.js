import { sequelize } from '../config/database.js';
import { User, Car, Location, Booking } from '../models/index.js';

const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');

    // Create locations
    const locations = await Location.bulkCreate([
      {
        name: 'Downtown Branch',
        address: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        latitude: 40.7589,
        longitude: -73.9851,
        phone: '+1-555-0101',
        email: 'downtown@autogoquest.com',
        amenities: ['WiFi', 'Parking', 'Coffee', 'Restrooms']
      },
      {
        name: 'Airport Terminal',
        address: '456 Airport Road',
        city: 'New York',
        state: 'NY',
        zipCode: '10002',
        country: 'USA',
        latitude: 40.6413,
        longitude: -73.7781,
        phone: '+1-555-0102',
        email: 'airport@autogoquest.com',
        amenities: ['WiFi', 'Parking', 'Lounge', 'Shuttle Service']
      },
      {
        name: 'City Center',
        address: '789 Central Avenue',
        city: 'New York',
        state: 'NY',
        zipCode: '10003',
        country: 'USA',
        latitude: 40.7505,
        longitude: -73.9934,
        phone: '+1-555-0103',
        email: 'citycenter@autogoquest.com',
        amenities: ['WiFi', 'Parking', 'Valet', 'Restrooms']
      }
    ]);

    console.log('Locations created');

    // Create cars
    const cars = await Car.bulkCreate([
      {
        name: 'Tesla Model S',
        brand: 'Tesla',
        model: 'Model S',
        year: 2023,
        price: 120.00,
        originalPrice: 150.00,
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400&h=300&fit=crop',
        fuelType: 'Electric',
        transmission: 'Automatic',
        seats: 5,
        doors: 4,
        luggage: 2,
        range: '405 miles',
        acceleration: '0-60 in 3.1s',
        topSpeed: 140,
        features: ['Autopilot', 'Premium Interior', 'Supercharging', 'Premium Audio'],
        specifications: {
          battery: '100 kWh',
          motor: 'Dual Motor',
          drivetrain: 'AWD'
        },
        rating: 4.9,
        reviewCount: 156,
        locationId: locations[0].id,
        category: 'luxury',
        status: 'active'
      },
      {
        name: 'BMW X5',
        brand: 'BMW',
        model: 'X5',
        year: 2023,
        price: 95.00,
        originalPrice: 110.00,
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop',
        fuelType: 'Hybrid',
        transmission: 'Automatic',
        seats: 7,
        doors: 4,
        luggage: 3,
        range: '500 miles',
        acceleration: '0-60 in 5.2s',
        topSpeed: 155,
        features: ['Leather Seats', 'Navigation', 'Heated Seats', 'Panoramic Roof'],
        specifications: {
          engine: '3.0L Turbo',
          horsepower: '375 hp',
          drivetrain: 'AWD'
        },
        rating: 4.8,
        reviewCount: 203,
        locationId: locations[1].id,
        category: 'suv',
        status: 'active'
      },
      {
        name: 'Mercedes C-Class',
        brand: 'Mercedes',
        model: 'C-Class',
        year: 2023,
        price: 85.00,
        originalPrice: 95.00,
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        seats: 5,
        doors: 4,
        luggage: 2,
        range: '400 miles',
        acceleration: '0-60 in 5.7s',
        topSpeed: 130,
        features: ['Leather Interior', 'Premium Sound', 'Climate Control', 'LED Lights'],
        specifications: {
          engine: '2.0L Turbo',
          horsepower: '255 hp',
          drivetrain: 'RWD'
        },
        rating: 4.7,
        reviewCount: 98,
        locationId: locations[2].id,
        category: 'luxury',
        status: 'active'
      },
      {
        name: 'Toyota Camry',
        brand: 'Toyota',
        model: 'Camry',
        year: 2023,
        price: 55.00,
        originalPrice: 65.00,
        image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop',
        fuelType: 'Hybrid',
        transmission: 'Automatic',
        seats: 5,
        doors: 4,
        luggage: 2,
        range: '600 miles',
        acceleration: '0-60 in 7.2s',
        topSpeed: 115,
        features: ['Backup Camera', 'Apple CarPlay', 'Lane Assist', 'Adaptive Cruise'],
        specifications: {
          engine: '2.5L Hybrid',
          horsepower: '208 hp',
          drivetrain: 'FWD'
        },
        rating: 4.5,
        reviewCount: 145,
        locationId: locations[0].id,
        category: 'midsize',
        status: 'active'
      },
      {
        name: 'Honda Civic',
        brand: 'Honda',
        model: 'Civic',
        year: 2023,
        price: 45.00,
        originalPrice: 50.00,
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop',
        fuelType: 'Petrol',
        transmission: 'Manual',
        seats: 5,
        doors: 4,
        luggage: 2,
        range: '450 miles',
        acceleration: '0-60 in 8.1s',
        topSpeed: 125,
        features: ['Backup Camera', 'Bluetooth', 'USB Ports', 'Air Conditioning'],
        specifications: {
          engine: '2.0L',
          horsepower: '158 hp',
          drivetrain: 'FWD'
        },
        rating: 4.3,
        reviewCount: 87,
        locationId: locations[1].id,
        category: 'compact',
        status: 'active'
      },
      {
        name: 'Ford Mustang',
        brand: 'Ford',
        model: 'Mustang',
        year: 2023,
        price: 75.00,
        originalPrice: 85.00,
        image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
        fuelType: 'Petrol',
        transmission: 'Manual',
        seats: 4,
        doors: 2,
        luggage: 1,
        range: '350 miles',
        acceleration: '0-60 in 4.5s',
        topSpeed: 155,
        features: ['Sport Mode', 'Leather Seats', 'Premium Audio', 'Navigation'],
        specifications: {
          engine: '5.0L V8',
          horsepower: '460 hp',
          drivetrain: 'RWD'
        },
        rating: 4.6,
        reviewCount: 112,
        locationId: locations[2].id,
        category: 'sports',
        status: 'active'
      }
    ]);

    console.log('Cars created');

    // Create a test user
    const testUser = await User.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      password: 'password123',
      phone: '+1-555-0123',
      dateOfBirth: '1990-01-01',
      licenseNumber: 'DL123456789',
      licenseExpiry: '2025-12-31',
      isVerified: true
    });

    console.log('Test user created');

    // Create a sample booking
    await Booking.create({
      userId: testUser.id,
      carId: cars[0].id,
      pickupLocationId: locations[0].id,
      dropoffLocationId: locations[0].id,
      pickupDate: '2024-03-15',
      dropoffDate: '2024-03-18',
      pickupTime: '10:00',
      dropoffTime: '10:00',
      totalPrice: 360.00,
      status: 'confirmed',
      paymentStatus: 'paid'
    });

    console.log('Sample booking created');
    console.log('Database seeding completed successfully!');

  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
};

export default seedDatabase;
