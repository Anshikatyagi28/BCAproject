import express from 'express';
import { body } from 'express-validator';
import {
  getCars,
  getCar,
  createCar,
  updateCar,
  deleteCar,
  getCarAvailability
} from '../controllers/carsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const createCarValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Car name must be between 2 and 100 characters'),
  body('brand')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Brand must be between 2 and 50 characters'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('fuelType')
    .isIn(['Petrol', 'Diesel', 'Electric', 'Hybrid'])
    .withMessage('Invalid fuel type'),
  body('transmission')
    .isIn(['Manual', 'Automatic'])
    .withMessage('Invalid transmission type'),
  body('seats')
    .isInt({ min: 1, max: 9 })
    .withMessage('Seats must be between 1 and 9'),
  body('locationId')
    .isInt({ min: 1 })
    .withMessage('Valid location ID is required'),
  body('category')
    .isIn(['economy', 'compact', 'midsize', 'fullsize', 'luxury', 'suv', 'van', 'convertible', 'sports'])
    .withMessage('Invalid category')
];

const updateCarValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Car name must be between 2 and 100 characters'),
  body('brand')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Brand must be between 2 and 50 characters'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('fuelType')
    .optional()
    .isIn(['Petrol', 'Diesel', 'Electric', 'Hybrid'])
    .withMessage('Invalid fuel type'),
  body('transmission')
    .optional()
    .isIn(['Manual', 'Automatic'])
    .withMessage('Invalid transmission type'),
  body('seats')
    .optional()
    .isInt({ min: 1, max: 9 })
    .withMessage('Seats must be between 1 and 9'),
  body('locationId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Valid location ID is required'),
  body('category')
    .optional()
    .isIn(['economy', 'compact', 'midsize', 'fullsize', 'luxury', 'suv', 'van', 'convertible', 'sports'])
    .withMessage('Invalid category')
];

// Routes
router.get('/', getCars);
router.get('/:id', getCar);
router.get('/:id/availability', getCarAvailability);

// Admin routes
router.post('/', protect, createCarValidation, createCar);
router.put('/:id', protect, updateCarValidation, updateCar);
router.delete('/:id', protect, deleteCar);

export default router;
