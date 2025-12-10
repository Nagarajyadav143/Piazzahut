import React from 'react';

const SpecialOffers: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Special Offers</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Take advantage of our limited-time offers and special deals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* First Offer */}
          <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-lg overflow-hidden shadow-lg">
            <div className="p-8 text-white">
              <div className="mb-4">
                <span className="inline-block py-1 px-3 rounded-full bg-yellow-500 text-black text-sm font-semibold">
                  Family Deal
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-4">Family Feast</h3>
              <p className="mb-6">
                Get 2 large pizzas, 4 drinks, and a side of garlic bread for a special price.
                Perfect for family gatherings!
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold">$34.99</span>
                  <span className="text-white/70 line-through ml-2">$45.99</span>
                </div>
                <button className="bg-white text-red-600 hover:bg-gray-100 font-bold py-2 px-6 rounded transition-colors">
                  Order Now
                </button>
              </div>
            </div>
          </div>

          {/* Second Offer */}
          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg overflow-hidden shadow-lg">
            <div className="p-8 text-white">
              <div className="mb-4">
                <span className="inline-block py-1 px-3 rounded-full bg-red-600 text-white text-sm font-semibold">
                  Limited Time
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-4">Buy 1 Get 1 Free</h3>
              <p className="mb-6">
                Buy any large pizza at regular price and get a second pizza of equal or lesser value for free!
                Available for takeout orders only.
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold">From $16.99</span>
                </div>
                <button className="bg-white text-yellow-600 hover:bg-gray-100 font-bold py-2 px-6 rounded transition-colors">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;