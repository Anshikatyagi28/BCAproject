import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Users, 
  Fuel, 
  Cog, 
  Star, 
  Shield, 
  Calendar, 
  MapPin, 
  ChevronLeft, 
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import BookingForm from '../components/BookingForm';
import MapComponent from '../components/MapComponent';

const CarDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isBookingFormOpen, setIsBookingFormOpen] = useState(false);

  // Mock car data - in real app, this would come from API
  const car = {
    id: '1',
    name: 'BMW 3 Series',
    brand: 'BMW',
    category: 'Luxury',
    price: 89,
    images: [
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    rating: 4.8,
    reviews: 124,
    features: {
      seats: 5,
      fuel: 'Petrol',
      transmission: 'Automatic',
      engine: '2.0L Turbo',
      year: 2023,
      color: 'Alpine White'
    },
    specifications: [
      { label: 'Engine', value: '2.0L 4-Cylinder Turbo' },
      { label: 'Horsepower', value: '255 HP' },
      { label: 'Torque', value: '295 lb-ft' },
      { label: '0-60 mph', value: '5.6 seconds' },
      { label: 'Top Speed', value: '155 mph' },
      { label: 'Fuel Economy', value: '26/36 mpg' },
    ],
    amenities: [
      'Premium Audio System',
      'Leather Seats',
      'Navigation System',
      'Bluetooth Connectivity',
      'Backup Camera',
      'Heated Seats',
      'Sunroof',
      'Keyless Entry',
    ],
    pickupLocation: '123 Main Street, Downtown',
    available: true,
    description: 'Experience the perfect balance of luxury and performance with the BMW 3 Series. This premium sedan combines cutting-edge technology with exceptional comfort, making it ideal for both business and leisure travel.'
  };

  if (!car) {
    return <Navigate to="/cars" replace />;
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length);
  };

  const handleBookingComplete = (data: any) => {
    // Handle successful booking
    console.log('Booking completed:', data);
    setIsBookingFormOpen(false);
    // You would typically redirect to a success page or show a success modal
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <button
            onClick={() => window.history.back()}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Cars</span>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="relative h-96 overflow-hidden">
                <img
                  src={car.images[currentImageIndex]}
                  alt={car.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation Arrows */}
                {car.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 bg-opacity-80 p-2 rounded-full shadow-lg hover:bg-opacity-100 transition-all duration-200"
                    >
                      <ChevronLeft className="w-6 h-6 text-gray-900 dark:text-white" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 bg-opacity-80 p-2 rounded-full shadow-lg hover:bg-opacity-100 transition-all duration-200"
                    >
                      <ChevronRight className="w-6 h-6 text-gray-900 dark:text-white" />
                    </button>
                  </>
                )}

                {/* Availability Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                    car.available 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                  }`}>
                    {car.available ? 'Available Now' : 'Currently Rented'}
                  </span>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-2 rounded-full flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {car.rating}
                  </span>
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {car.images.length > 1 && (
                <div className="p-4 flex space-x-2">
                  {car.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                        currentImageIndex === index
                          ? 'border-blue-500'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${car.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Car Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Header */}
            <div>
              <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-medium mb-2">
                <span>{car.brand}</span>
                <span>•</span>
                <span>{car.category}</span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {car.name}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-lg font-medium text-gray-900 dark:text-white">
                    {car.rating}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    ({car.reviews} reviews)
                  </span>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {car.description}
              </p>
            </div>

            {/* Price */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">
                    ${car.price}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400 text-lg">/day</span>
                </div>
                <button
                  onClick={() => setIsBookingFormOpen(true)}
                  disabled={!car.available}
                  className={`px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 ${
                    car.available
                      ? 'bg-blue-900 text-white hover:from-blue-600 hover:to-purple-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {car.available ? 'Book Now' : 'Not Available'}
                </button>
              </div>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-lg">
                <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {car.features.seats}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Seats</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-lg">
                <Fuel className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-gray-900 dark:text-white">
                  {car.features.fuel}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Fuel</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-lg">
                <Cog className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-gray-900 dark:text-white">
                  {car.features.transmission}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Transmission</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-lg">
                <Calendar className="w-8 h-8 text-red-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {car.features.year}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Year</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Detailed Information */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Specifications */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Specifications
            </h3>
            <div className="space-y-4">
              {car.specifications.map((spec, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                  <span className="text-gray-600 dark:text-gray-400">{spec.label}</span>
                  <span className="font-medium text-gray-900 dark:text-white">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Included Features
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {car.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Pickup Location */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
            <div className="flex items-center space-x-3 mb-6">
              <MapPin className="w-6 h-6 text-blue-500" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Pickup Location
              </h3>
            </div>
            <MapComponent location={car.pickupLocation} />
          </div>
        </motion.div>
      </div>

      {/* Booking Form Modal */}
      <BookingForm
        isOpen={isBookingFormOpen}
        onClose={() => setIsBookingFormOpen(false)}
        carName={car.name}
        carPrice={car.price}
        onBookingComplete={handleBookingComplete}
      />
    </div>
  );
};

export default CarDetails;