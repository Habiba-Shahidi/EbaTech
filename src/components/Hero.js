import React from 'react';

const Hero = () => {
  return (
    <div className="bg-bs-blue text-white py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Empowering Businesses with Innovative Solutions
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          We deliver cutting-edge technology solutions to drive your business forward.
        </p>
        <button className="bg-bs-orange text-white font-bold py-2 px-4 rounded hover:bg-orange-700 transition duration-300">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Hero;