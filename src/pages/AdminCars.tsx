import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Car, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  MoreVertical,
  Star,
  Users,
  Fuel,
  Cog
} from 'lucide-react';

const AdminCars: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const cars = [
    {
      id: '1',
      name: 'BMW 3 Series',
      brand: 'BMW',
      category: 'Luxury',
      price: 89,
      image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.8,
      reviews: 124,
      features: { seats: 5, fuel: 'Petrol', transmission: 'Automatic' },
      status: 'available',
      bookings: 45,
      revenue: 8950,
      year: 2023
    },
    {
      id: '2',
      name: 'Tesla Model 3',
      brand: 'Tesla',
      category: 'Electric',
      price: 95,
      image: 'https://images.pexels.com/photos/9053531/pexels-photo-9053531.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.9,
      reviews: 89,
      features: { seats: 5, fuel: 'Electric', transmission: 'Automatic' },
      status: 'rented',
      bookings: 38,
      revenue: 7220,
      year: 2023
    },
    {
      id: '3',
      name: 'Toyota Camry',
      brand: 'Toyota',
      category: 'Sedan',
      price: 45,
      image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.6,
      reviews: 203,
      features: { seats: 5, fuel: 'Hybrid', transmission: 'Automatic' },
      status: 'available',
      bookings: 32,
      revenue: 6400,
      year: 2022
    },
    {
      id: '4',
      name: 'Mercedes C-Class',
      brand: 'Mercedes',
      category: 'Luxury',
      price: 105,
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.7,
      reviews: 156,
      features: { seats: 5, fuel: 'Petrol', transmission: 'Automatic' },
      status: 'maintenance',
      bookings: 28,
      revenue: 5880,
      year: 2023
    },
    {
      id: '5',
      name: 'Honda Civic',
      brand: 'Honda',
      category: 'Compact',
      price: 35,
      image: 'https://images.pexels.com/photos/1149137/pexels-photo-1149137.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.4,
      reviews: 89,
      features: { seats: 5, fuel: 'Petrol', transmission: 'Manual' },
      status: 'available',
      bookings: 22,
      revenue: 3850,
      year: 2022
    },
    {
      id: '6',
      name: 'Ford Mustang',
      brand: 'Ford',
      category: 'Sports',
      price: 120,
      image: 'https://images.pexels.com/photos/544542/pexels-photo-544542.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.9,
      reviews: 234,
      features: { seats: 4, fuel: 'Petrol', transmission: 'Automatic' },
      status: 'available',
      bookings: 41,
      revenue: 9840,
      year: 2023
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'available', label: 'Available' },
    { value: 'rented', label: 'Rented' },
    { value: 'maintenance', label: 'Maintenance' }
  ];

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         car.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || car.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'rented':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const stats = [
    { label: 'Total Cars', value: cars.length, color: 'from-blue-500 to-blue-600' },
    { label: 'Available', value: cars.filter(c => c.status === 'available').length, color: 'from-green-500 to-green-600' },
    { label: 'Rented', value: cars.filter(c => c.status === 'rented').length, color: 'from-purple-500 to-purple-600' },
    { label: 'Maintenance', value: cars.filter(c => c.status === 'maintenance').length, color: 'from-pink-500 to-pink-600' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Car Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your fleet of rental cars
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="mt-4 sm:mt-0 px-6 py-3 bg-blue-900 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Car</span>
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          >
            <div className={`bg-gradient-to-r ${stat.color} w-12 h-12 rounded-full flex items-center justify-center mb-4`}>
              <Car className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search cars by name or brand..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button className="px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center space-x-2">
            <Filter className="w-5 h-5" />
            <span>More Filters</span>
          </button>
        </div>
      </motion.div>

      {/* Cars Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredCars.map((car, index) => (
          <motion.div
            key={car.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="relative">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(car.status)}`}>
                  {car.status}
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
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {car.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {car.brand} • {car.category} • {car.year}
                  </p>
                </div>
                <div className="relative">
                  <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4 text-sm text-gray-600 dark:text-gray-400">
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

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Bookings:</span>
                  <span className="font-semibold text-gray-900 dark:text-white ml-1">
                    {car.bookings}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Revenue:</span>
                  <span className="font-semibold text-green-600 dark:text-green-400 ml-1">
                    ${car.revenue.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${car.price}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">/day</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors duration-200">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors duration-200">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredCars.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <Car className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No cars found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search criteria or add a new car to get started
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default AdminCars;