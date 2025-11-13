import React from 'react';
import { MapPin } from 'lucide-react';

interface MapComponentProps {
  location: string;
  className?: string;
}

const MapComponent: React.FC<MapComponentProps> = ({ location, className = '' }) => {
  // This is a placeholder for Google Maps integration
  // In a real application, you would integrate with Google Maps API
  
  return (
    <div className={`bg-gray-100 dark:bg-gray-700 rounded-lg p-8 ${className}`}>
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-blue-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Pickup Location
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {location}
          </p>
          <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200">
            Get Directions
          </button>
        </div>
      </div>
    </div>
  );
};

export default MapComponent;