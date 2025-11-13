# AutoGo Quest Backend API

A Node.js/Express backend API for the AutoGo Quest car rental application, built with PostgreSQL and Sequelize ORM.

## Features

- **User Authentication**: JWT-based authentication with registration and login
- **Car Management**: CRUD operations for cars with filtering and search
- **Booking System**: Complete booking lifecycle management
- **Location Management**: Pickup and dropoff location handling
- **Role-based Access**: Admin and user roles with different permissions
- **Data Validation**: Input validation using express-validator
- **Security**: Password hashing, CORS, Helmet security headers

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Security**: bcryptjs, helmet, cors

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. **Clone the repository and navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `.env` file and update the values:
   ```bash
   cp .env.example .env
   ```
   - Update the following variables in `.env`:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=autogo_quest
   DB_USER=your_postgres_username
   DB_PASSWORD=your_postgres_password
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Database Setup**
   - Create a PostgreSQL database named `autogo_quest`
   - The application will automatically create tables on first run

5. **Start the server**
   ```bash
   # Development mode (with auto-restart)
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000` (or the port specified in `.env`)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info
- `PUT /api/auth/updatedetails` - Update user details
- `PUT /api/auth/updatepassword` - Update password
- `GET /api/auth/logout` - Logout

### Cars
- `GET /api/cars` - Get all cars (with filtering)
- `GET /api/cars/:id` - Get single car
- `GET /api/cars/brands` - Get available brands
- `GET /api/cars/categories` - Get available categories
- `GET /api/cars/featured` - Get featured cars
- `POST /api/cars` - Create car (Admin only)
- `PUT /api/cars/:id` - Update car (Admin only)
- `DELETE /api/cars/:id` - Delete car (Admin only)

### Bookings
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get single booking
- `GET /api/bookings/stats` - Get booking statistics
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Locations
- `GET /api/locations` - Get all locations
- `GET /api/locations/:id` - Get single location
- `GET /api/locations/city/:city` - Get locations by city
- `GET /api/locations/search?q=search_term` - Search locations
- `POST /api/locations` - Create location (Admin only)
- `PUT /api/locations/:id` - Update location (Admin only)
- `DELETE /api/locations/:id` - Delete location (Admin only)

## Data Models

### User
- id, firstName, lastName, email, password, phone, dateOfBirth, licenseNumber, role, isActive, lastLogin

### Car
- id, name, brand, price, originalPrice, image, rating, reviews, location, available, features, fuelType, passengers, transmission, category, description, specifications

### Booking
- id, userId, carId, pickupLocationId, dropoffLocationId, pickupDate, dropoffDate, pickupTime, dropoffTime, totalDays, dailyRate, insuranceFee, totalAmount, status, paymentStatus, paymentMethod, specialRequests, bookingReference

### Location
- id, name, address, city, state, zipCode, latitude, longitude, phone, hours, isActive

## Authentication

The API uses JWT (JSON Web Token) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error messages"] // for validation errors
}
```

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (not implemented yet)

### Project Structure

```
backend/
├── config/          # Database configuration
├── controllers/     # Route controllers
├── middleware/      # Custom middleware
├── models/         # Sequelize models
├── routes/         # API routes
├── utils/          # Utility functions
├── app.js          # Express app setup
├── server.js       # Server entry point
└── package.json    # Dependencies and scripts
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
