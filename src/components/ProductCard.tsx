import React, { useState } from 'react';
import { Plus, Check, Minus } from 'lucide-react';
import { MenuItem, MenuItemOption } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  item: MenuItem;
}

const ProductCard: React.FC<ProductCardProps> = ({ item }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleOption = (optionId: string) => {
    setSelectedOptions(prev => 
      prev.includes(optionId)
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
  };

  const handleAddToCart = () => {
    addToCart(item, quantity, selectedOptions);
    setQuantity(1);
    setSelectedOptions([]);
    setIsExpanded(false);
  };

  const calculatePrice = () => {
    let total = item.price;
    
    // Add option prices
    if (item.options) {
      item.options.forEach(option => {
        if (selectedOptions.includes(option.id)) {
          total += option.price;
        }
      });
    }
    
    return (total * quantity).toFixed(2);
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <div 
        className="h-48 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${item.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
          <div className="p-4">
            <h3 className="text-xl font-bold text-white">{item.name}</h3>
            <p className="text-sm text-white/90">{item.description}</p>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xl font-bold text-gray-800">${item.price.toFixed(2)}</span>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
          >
            {isExpanded ? 'Less options' : 'More options'}
          </button>
        </div>

        {isExpanded && (
          <div className="mb-4 space-y-4">
            {/* Quantity selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
              <div className="flex items-center">
                <button 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-l"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="bg-gray-100 text-gray-800 py-2 px-4">{quantity}</span>
                <button 
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-r"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Options */}
            {item.options && item.options.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
                <div className="space-y-2">
                  {item.options.map((option: MenuItemOption) => (
                    <button
                      key={option.id}
                      onClick={() => handleToggleOption(option.id)}
                      className={`
                        w-full py-2 px-3 rounded-md border text-left flex justify-between items-center
                        ${selectedOptions.includes(option.id) 
                          ? 'border-red-600 bg-red-50 text-red-600' 
                          : 'border-gray-300 hover:border-gray-400 text-gray-700'
                        }
                        transition-colors
                      `}
                    >
                      <span>{option.name} (+${option.price.toFixed(2)})</span>
                      {selectedOptions.includes(option.id) && <Check className="h-4 w-4" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="text-right">
              <span className="font-bold">
                Total: ${calculatePrice()}
              </span>
            </div>
          </div>
        )}

        <button 
          onClick={handleAddToCart}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;