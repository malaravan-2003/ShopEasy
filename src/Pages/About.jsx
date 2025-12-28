import React from 'react';
import Infosection from '../components/Infosection';

const About = () => {
  return (
    <div className="container mx-auto py-10 px-4 md:px-16 lg:px-24">
      <h2 className="text-2xl font-semibold mb-6">About Us</h2>

      <div className="bg-white border rounded-lg shadow-sm p-6">
        <p className="text-gray-700 mb-4 leading-relaxed">
          Welcome to <span className="font-semibold text-red-600">ShopEase</span>, 
          your one-stop destination for quality products at affordable prices.
          We focus on delivering the best online shopping experience with secure
          payments and fast delivery.
        </p>

        <p className="text-gray-700 mb-4 leading-relaxed">
          Our mission is to make online shopping simple, reliable, and enjoyable.
          We carefully select our products to ensure high quality and customer
          satisfaction.
        </p>

      <Infosection />
      </div>
    </div>
  );
};

export default About;
