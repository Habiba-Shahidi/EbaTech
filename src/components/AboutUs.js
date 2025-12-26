import React from 'react';

const AboutUs = () => (
  <div className="py-16 bg-gray-50">
    <div className="container mx-auto px-4">
      {/* Header Section */}
      <h2 className="text-4xl font-bold text-center text-bs-blue mb-8">
        About Us
      </h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        We are experts in crafting innovative and scalable software solutions. Our expertise spans app development and software engineering, leveraging modern technologies to build high-performing applications that drive business success.
      </p>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        
        {/* Text Section */}
        <div className="md:w-1/2 text-gray-700">
          <h3 className="text-2xl font-semibold mb-4">
            App & Software Development Services
          </h3>
          <p className="mb-4">
            Our development services encompass mobile, web, and desktop applications designed to meet your unique business requirements. We prioritize seamless user experiences, performance, and scalability, ensuring that your software can grow with your business.
          </p>
          <p className="mb-4">
            We specialize in modern tech stacks including React, React Native, Node.js, and cloud solutions. From API integration to database management, our development process includes rigorous testing, user-focused design, and support for continuous deployment.
          </p>
          <p className="mb-6">
            Our commitment to innovation drives us to stay updated with the latest development frameworks, delivering software that is robust, secure, and adaptable to your needs.
          </p>
          
          {/* View More Button */}
          <a 
            href="https://glowoman.in/" // Change to appropriate link
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold rounded-full shadow-md hover:from-blue-600 hover:to-teal-500 transition-transform duration-200 transform hover:scale-105"
          >
            Learn More About Us <span className="ml-2">→</span>
          </a>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 grid grid-cols-2 gap-4">
          <img 
            src="/assets/Images/dev_team.png" 
            alt="Development Team" 
            className="rounded-lg object-cover h-48 w-full shadow-md" 
          />
          <img 
            src="/assets/Images/code_preview.png" 
            alt="Code Preview" 
            className="rounded-lg object-cover h-48 w-full shadow-md" 
          />
          <img 
            src="/assets/Images/tech_stack.png" 
            alt="Tech Stack" 
            className="rounded-lg object-cover h-48 w-full shadow-md" 
          />
          <img 
            src="/assets/Images/deployment.png" 
            alt="Deployment" 
            className="rounded-lg object-cover h-48 w-full shadow-md" 
          />
        </div>
      </div>
    </div>
  </div>
);

export default AboutUs;
