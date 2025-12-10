import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import PaymentModal from './PaymentModal';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className={`text-2xl font-bold ${isScrolled ? 'text-red-600' : 'text-white'}`}>
              PizzaMania
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className={`font-medium ${isScrolled ? 'text-gray-800' : 'text-white'} hover:text-red-500 transition-colors`}>Home</a>
            <a href="#menu" className={`font-medium ${isScrolled ? 'text-gray-800' : 'text-white'} hover:text-red-500 transition-colors`}>Menu</a>
            <a href="#about" className={`font-medium ${isScrolled ? 'text-gray-800' : 'text-white'} hover:text-red-500 transition-colors`}>About</a>
            <a href="#locations" className={`font-medium ${isScrolled ? 'text-gray-800' : 'text-white'} hover:text-red-500 transition-colors`}>Locations</a>
            <a href="#contact" className={`font-medium ${isScrolled ? 'text-gray-800' : 'text-white'} hover:text-red-500 transition-colors`}>Contact</a>
          </nav>

          {/* Cart button */}
          <div className="flex items-center">
            <button 
              onClick={() => setIsPaymentModalOpen(true)}
              className={`relative p-2 rounded-full ${
                isScrolled ? 'bg-red-100 text-red-600' : 'bg-white/20 text-white'
              } hover:bg-red-500 hover:text-white transition-colors`}
              aria-label="View cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button 
              className="ml-4 p-2 rounded-full md:hidden"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? (
                <X className={`h-6 w-6 ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              ) : (
                <Menu className={`h-6 w-6 ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg absolute top-full left-0 right-0">
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              <a href="#home" className="font-medium text-gray-800 hover:text-red-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#menu" className="font-medium text-gray-800 hover:text-red-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Menu</a>
              <a href="#about" className="font-medium text-gray-800 hover:text-red-500 transition-colors" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#locations" className="font-medium text-gray-800 hover:text-red-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Locations</a>
              <a href="#contact" className="font-medium text-gray-800 hover:text-red-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </header>

      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
      />
    </>
  );
};

export default Header;