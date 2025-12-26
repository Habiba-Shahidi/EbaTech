import React from 'react';

const ProductFeature = ({ icon, title }) => (
  <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md">
    <div className="w-16 h-16 mb-2 rounded-full bg-blue-100 flex items-center justify-center">
      <img src={icon} alt={title} className="w-8 h-8" />
    </div>
    <h3 className="text-sm font-semibold text-gray-800 text-center">{title}</h3>
  </div>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center mb-12">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <div className="bg-blue-600 text-white font-bold py-2 px-4 rounded-full inline-block mb-4">
              EbaTech
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Innovative & Scalable App Development Solutions
            <br />
            
            </h1>
            <p className="text-gray-600 mb-6">
            At Ebatech, we have developed a diverse range of solutions and gained extensive experience in the services we offer: Customer Relationship Management(CRM) Solutions, E-commerce Solutions, Web Development and Mobile Application Development.
            </p>
            <p className="text-gray-600 mb-6">
            Our specialists have been delivering high-quality software solutions to a global clientele, ensuring each product is tailored to meet specific business needs with efficiency, reliability, and user satisfaction.
            </p>
          </div>
          <div className="md:w-1/2">
            <img 
              src="/assets/Images/TechImage1.jpg" 
             // alt="VISoF Illustration" 
              className="w-full h-auto"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <ProductFeature icon="/assets/Icons/iosIcon.webp" title="iOS Development" />
          <ProductFeature icon="/assets/Icons/androidIcon.png" title="Android Development" />
          <ProductFeature icon="/assets/Icons/reactIcon.png" title="React-Native" />
        </div>
      </div>
    </div>
  );
}