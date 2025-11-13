import { validationResult } from 'express-validator';
import { Car, Location } from '../models/index.js';
import { Op } from 'sequelize';

// @desc    Get all cars
// @route   GET /api/cars
// @access  Public
const getCars = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const offset = (page - 1) * limit;

    // Build where clause
    const where = { available: true };

    // Filters
    if (req.query.brand) {
      where.brand = { [Op.iLike]: `%${req.query.brand}%` };
    }

    if (req.query.category) {
      where.category = req.query.category;
    }

    if (req.query.fuelType) {
      where.fuelType = req.query.fuelType;
    }

    if (req.query.locationId) {
      where.locationId = req.query.locationId;
    }

    if (req.query.minPrice) {
      where.price = { ...where.price, [Op.gte]: parseFloat(req.query.minPrice) };
    }

    if (req.query.maxPrice) {
      where.price = { ...where.price, [Op.lte]: parseFloat(req.query.maxPrice) };
    }

    // Search
    if (req.query.search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${req.query.search}%` } },
        { brand: { [Op.iLike]: `%${req.query.search}%` } },
        { model: { [Op.iLike]: `%${req.query.search}%` } }
      ];
    }

    // Sort
    let order = [['createdAt', 'DESC']];
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'price-low':
          order = [['price', 'ASC']];
          break;
        case 'price-high':
          order = [['price', 'DESC']];
          break;
        case 'rating':
          order = [['rating', 'DESC']];
          break;
        case 'newest':
          order = [['createdAt', 'DESC']];
          break;
        default:
          order = [['createdAt', 'DESC']];
      }
    }

    const { count, rows: cars } = await Car.findAndCountAll({
      where,
      include: [
        {
          model: Location,
          as: 'location',
          attributes: ['id', 'name', 'city', 'address']
        }
      ],
      limit,
      offset,
      order
    });

    res.status(200).json({
      success: true,
      data: cars,
      pagination: {
        page,
        limit,
        total: count,
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    console.error('Get cars error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
const getCar = async (req, res) => {
  try {
    const car = await Car.findByPk(req.params.id, {
      include: [
        {
          model: Location,
          as: 'location',
          attributes: ['id', 'name', 'city', 'address', 'phone', 'email']
        }
      ]
    });

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }

    res.status(200).json({
      success: true,
      data: car
    });
  } catch (error) {
    console.error('Get car error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Create new car
// @route   POST /api/cars
// @access  Private (Admin only)
const createCar = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const car = await Car.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Car created successfully',
      data: car
    });
  } catch (error) {
    console.error('Create car error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update car
// @route   PUT /api/cars/:id
// @access  Private (Admin only)
const updateCar = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const car = await Car.findByPk(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }

    await car.update(req.body);

    res.status(200).json({
      success: true,
      message: 'Car updated successfully',
      data: car
    });
  } catch (error) {
    console.error('Update car error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete car
// @route   DELETE /api/cars/:id
// @access  Private (Admin only)
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByPk(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }

    await car.destroy();

    res.status(200).json({
      success: true,
      message: 'Car deleted successfully'
    });
  } catch (error) {
    console.error('Delete car error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get car availability for dates
// @route   GET /api/cars/:id/availability
// @access  Public
const getCarAvailability = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Start date and end date are required'
      });
    }

    const car = await Car.findByPk(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }

    // For now, just return the car's available status
    // In a real implementation, you'd check against existing bookings
    const isAvailable = car.available;

    res.status(200).json({
      success: true,
      data: {
        carId: car.id,
        available: isAvailable,
        startDate,
        endDate
      }
    });
  } catch (error) {
    console.error('Get car availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export {
  getCars,
  getCar,
  createCar,
  updateCar,
  deleteCar,
  getCarAvailability
};
