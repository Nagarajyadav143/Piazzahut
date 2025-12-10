import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import SpecialOffers from './components/SpecialOffers';
import Testimonials from './components/Testimonials';
import Locations from './components/Locations';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen">
        <Header />
        <Hero />
        <MenuSection />
        <SpecialOffers />
        <Testimonials />
        <Locations />
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;