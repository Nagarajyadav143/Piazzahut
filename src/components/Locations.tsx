import React from 'react';
import { storeLocations } from '../data/locations';
import { MapPin, Phone, Clock } from 'lucide-react';

const Locations: React.FC = () => {
  return (
    <section id="locations" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Locations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find a PizzaDelight location near you. We're constantly expanding to serve you better.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {storeLocations.map(location => (
            <div 
              key={location.id} 
              className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">{location.name}</h3>
              
              <div className="flex items-start mb-3">
                <MapPin className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                <p className="text-gray-600">{location.address}</p>
              </div>
              
              <div className="flex items-center mb-3">
                <Phone className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
                <p className="text-gray-600">{location.phone}</p>
              </div>
              
              <div className="flex items-start">
                <Clock className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                <p className="text-gray-600">{location.hours}</p>
              </div>
              
              <button className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors">
                Order from this location
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;