import { validationResult } from 'express-validator';
import { Booking, Car, Location, User } from '../models/index.js';
import { Op } from 'sequelize';

// @desc    Get user bookings
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const where = { userId: req.user.id };

    // Filters
    if (req.query.status) {
      where.status = req.query.status;
    }

    if (req.query.paymentStatus) {
      where.paymentStatus = req.query.paymentStatus;
    }

    const { count, rows: bookings } = await Booking.findAndCountAll({
      where,
      include: [
        {
          model: Car,
          as: 'car',
          attributes: ['id', 'name', 'brand', 'image', 'price']
        },
        {
          model: Location,
          as: 'pickupLocation',
          attributes: ['id', 'name', 'city', 'address']
        },
        {
          model: Location,
          as: 'dropoffLocation',
          attributes: ['id', 'name', 'city', 'address']
        }
      ],
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: bookings,
      pagination: {
        page,
        limit,
        total: count,
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
const getBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      },
      include: [
        {
          model: Car,
          as: 'car',
          attributes: ['id', 'name', 'brand', 'model', 'image', 'price', 'fuelType', 'transmission', 'seats']
        },
        {
          model: Location,
          as: 'pickupLocation',
          attributes: ['id', 'name', 'city', 'address', 'phone', 'email']
        },
        {
          model: Location,
          as: 'dropoffLocation',
          attributes: ['id', 'name', 'city', 'address', 'phone', 'email']
        }
      ]
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      carId,
      pickupLocationId,
      dropoffLocationId,
      pickupDate,
      dropoffDate,
      pickupTime,
      dropoffTime,
      specialRequests
    } = req.body;

    // Check if car exists and is available
    const car = await Car.findByPk(carId);
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }

    if (!car.available) {
      return res.status(400).json({
        success: false,
        message: 'Car is not available for booking'
      });
    }

    // Check if locations exist
    const pickupLocation = await Location.findByPk(pickupLocationId);
    const dropoffLocation = await Location.findByPk(dropoffLocationId);

    if (!pickupLocation || !dropoffLocation) {
      return res.status(404).json({
        success: false,
        message: 'Invalid pickup or dropoff location'
      });
    }

    // Calculate total price
    const startDate = new Date(pickupDate);
    const endDate = new Date(dropoffDate);
    const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    const totalPrice = car.price * days;

    // Create booking
    const booking = await Booking.create({
      userId: req.user.id,
      carId,
      pickupLocationId,
      dropoffLocationId,
      pickupDate,
      dropoffDate,
      pickupTime,
      dropoffTime,
      specialRequests,
      totalPrice
    });

    // Return booking with related data
    const bookingWithDetails = await Booking.findByPk(booking.id, {
      include: [
        {
          model: Car,
          as: 'car',
          attributes: ['id', 'name', 'brand', 'image', 'price']
        },
        {
          model: Location,
          as: 'pickupLocation',
          attributes: ['id', 'name', 'city', 'address']
        },
        {
          model: Location,
          as: 'dropoffLocation',
          attributes: ['id', 'name', 'city', 'address']
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: bookingWithDetails
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update booking
// @route   PUT /api/bookings/:id
// @access  Private
const updateBooking = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const booking = await Booking.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Only allow updates for pending bookings
    if (booking.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Cannot update booking that is not pending'
      });
    }

    await booking.update(req.body);

    res.status(200).json({
      success: true,
      message: 'Booking updated successfully',
      data: booking
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Only allow cancellation for pending or confirmed bookings
    if (!['pending', 'confirmed'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel booking with current status'
      });
    }

    await booking.update({ status: 'cancelled' });

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export {
  getBookings,
  getBooking,
  createBooking,
  updateBooking,
  cancelBooking
};
