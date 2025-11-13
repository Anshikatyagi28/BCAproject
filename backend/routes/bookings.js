import express from 'express';
import { body } from 'express-validator';
import {
  getBookings,
  getBooking,
  createBooking,
  updateBooking,
  cancelBooking
} from '../controllers/bookingsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const createBookingValidation = [
  body('carId')
    .isInt({ min: 1 })
    .withMessage('Valid car ID is required'),
  body('pickupLocationId')
    .isInt({ min: 1 })
    .withMessage('Valid pickup location ID is required'),
  body('dropoffLocationId')
    .isInt({ min: 1 })
    .withMessage('Valid dropoff location ID is required'),
  body('pickupDate')
    .isISO8601()
    .withMessage('Valid pickup date is required'),
  body('dropoffDate')
    .isISO8601()
    .withMessage('Valid dropoff date is required')
    .custom((dropoffDate, { req }) => {
      if (new Date(dropoffDate) <= new Date(req.body.pickupDate)) {
        throw new Error('Dropoff date must be after pickup date');
      }
      return true;
    }),
  body('pickupTime')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Valid pickup time is required (HH:MM format)'),
  body('dropoffTime')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Valid dropoff time is required (HH:MM format)'),
  body('specialRequests')
    .optional()
    .isLength({ max: 1000 })
    .withMessage('Special requests cannot exceed 1000 characters')
];

const updateBookingValidation = [
  body('pickupLocationId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Valid pickup location ID is required'),
  body('dropoffLocationId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Valid dropoff location ID is required'),
  body('pickupDate')
    .optional()
    .isISO8601()
    .withMessage('Valid pickup date is required'),
  body('dropoffDate')
    .optional()
    .isISO8601()
    .withMessage('Valid dropoff date is required'),
  body('pickupTime')
    .optional()
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Valid pickup time is required (HH:MM format)'),
  body('dropoffTime')
    .optional()
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Valid dropoff time is required (HH:MM format)'),
  body('specialRequests')
    .optional()
    .isLength({ max: 1000 })
    .withMessage('Special requests cannot exceed 1000 characters')
];

// Routes
router.get('/', protect, getBookings);
router.get('/:id', protect, getBooking);
router.post('/', protect, createBookingValidation, createBooking);
router.put('/:id', protect, updateBookingValidation, updateBooking);
router.put('/:id/cancel', protect, cancelBooking);

export default router;
