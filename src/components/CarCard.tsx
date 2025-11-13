import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Fuel, Cog, Star } from 'lucide-react';

interface Car {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  features: {
    seats: number;
    fuel: string;
    transmission: string;
  };
  available: boolean;
}

interface CarCardProps {
  car: Car;
  index: number;
}

const CarCard: React.FC<CarCardProps> = ({ car, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
    >
      <div className="relative overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            car.available 
              ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
              : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
          }`}>
            {car.available ? 'Available' : 'Rented'}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <div className="bg-white dark:bg-gray-800 px-2 py-1 rounded-lg flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {car.rating}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-3">
          <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-1">
            {car.brand} • {car.category}
          </p>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {car.name}
          </h3>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
            <span>{car.rating} ({car.reviews} reviews)</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{car.features.seats}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Fuel className="w-4 h-4" />
              <span>{car.features.fuel}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Cog className="w-4 h-4" />
              <span>{car.features.transmission}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              ${car.price}
            </span>
            <span className="text-gray-600 dark:text-gray-400">/day</span>
          </div>
          
          <Link
            to={`/cars/${car.id}`}
            className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 ${
              car.available
                ? 'bg-blue-900 text-white hover:from-blue-600 hover:to-purple-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {car.available ? 'View Details' : 'Not Available'}
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CarCard;