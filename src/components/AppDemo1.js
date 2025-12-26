import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const DemoView = ({ headline, text, imageUrl }) => (
  <div className="flex flex-col md:flex-row items-center bg-gray-100 p-8 rounded-lg shadow-md">
    {/* Text Section */}
    <div className="md:w-2/5 text-center md:text-left mb-6 md:mb-0">
      <h2 className="text-3xl font-bold mb-4">{headline}</h2>
      <p className="text-gray-600">{text}</p>
      <a 
        href="https://glowoman.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-400 text-white font-semibold rounded-full shadow-md transition-transform duration-200 transform hover:scale-105 hover:from-teal-400 hover:to-blue-500"
      >
        View <FaArrowRight className="ml-2" />
      </a>
    </div>

    {/* Image Section */}
    <div className="md:w-2/3 flex justify-center">
      <img 
        src={imageUrl} 
        alt="Section Image" 
        className="rounded-lg w-full object-contain max-h-auto" 
      />
    </div>
  </div>
);

const AppDemo1 = () => (
  <div className="container mx-auto px-4 py-16">
    <DemoView 
      headline="Innovative App Development" 
      text="We specialize in building custom applications tailored to your business needs, with a focus on scalability and user experience." 
      imageUrl="/assets/Images/AppDemo1.png" // Replace with your image URL
    />
  </div>
);

export default AppDemo1;

