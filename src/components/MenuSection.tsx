import React, { useState } from 'react';
import { getMenuItemsByCategory } from '../data/menuItems';
import ProductCard from './ProductCard';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'pizza' | 'burger' | 'drink' | 'side'>('pizza');
  const [activePizzaSubcategory, setActivePizzaSubcategory] = useState<'classic' | 'gourmet' | 'specialty'>('classic');
  
  const categories = [
    { id: 'pizza', name: 'Pizzas' },
    { id: 'burger', name: 'Burgers' },
    { id: 'side', name: 'Sides' },
    { id: 'drink', name: 'Drinks' },
  ];

  const pizzaSubcategories = [
    { id: 'classic', name: 'Classic' },
    { id: 'gourmet', name: 'Gourmet' },
    { id: 'specialty', name: 'Specialty' },
  ];

  const menuItems = activeCategory === 'pizza' 
    ? getMenuItemsByCategory(activeCategory, activePizzaSubcategory)
    : getMenuItemsByCategory(activeCategory);

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Menu</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of handcrafted pizzas, juicy burgers, refreshing drinks, 
            and delicious sides. All made with the freshest ingredients.
          </p>
        </div>

        {/* Category navigation */}
        <div className="flex flex-col items-center space-y-4 mb-12">
          <div className="inline-flex rounded-md shadow-sm bg-white">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id as any)}
                className={`
                  px-6 py-3 text-sm font-medium 
                  ${activeCategory === category.id 
                    ? 'bg-red-600 text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                  ${categories[0].id === category.id ? 'rounded-l-md' : ''}
                  ${categories[categories.length - 1].id === category.id ? 'rounded-r-md' : ''}
                  transition-colors duration-200
                `}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Pizza subcategories */}
          {activeCategory === 'pizza' && (
            <div className="inline-flex rounded-md shadow-sm bg-white">
              {pizzaSubcategories.map(subcategory => (
                <button
                  key={subcategory.id}
                  onClick={() => setActivePizzaSubcategory(subcategory.id as any)}
                  className={`
                    px-6 py-2 text-sm font-medium 
                    ${activePizzaSubcategory === subcategory.id 
                      ? 'bg-yellow-500 text-white' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                    ${pizzaSubcategories[0].id === subcategory.id ? 'rounded-l-md' : ''}
                    ${pizzaSubcategories[pizzaSubcategories.length - 1].id === subcategory.id ? 'rounded-r-md' : ''}
                    transition-colors duration-200
                  `}
                >
                  {subcategory.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map(item => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;