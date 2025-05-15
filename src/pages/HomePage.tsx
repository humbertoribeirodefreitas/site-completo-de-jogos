import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedProducts from '../components/FeaturedProducts';
import StorageTypes from '../components/StorageTypes';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedProducts />
      <StorageTypes />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default HomePage;