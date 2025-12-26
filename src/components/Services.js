// import React from 'react';
// import { FaLaptopCode, FaMobileAlt, FaCloud, FaChartLine } from 'react-icons/fa';

// const ServiceCard = ({ icon, title, description }) => (
//   <div className="bg-white p-6 rounded-lg shadow-md">
//     <div className="text-4xl text-bs-blue mb-4">{icon}</div>
//     <h3 className="text-xl font-bold mb-2">{title}</h3>
//     <p className="text-gray-600">{description}</p>
//   </div>
// );

// const Services = () => {
//   const services = [
//     {
//       icon: <FaLaptopCode />,
//       title: "Custom Software Development",
//       description: "Tailored software solutions to meet your unique business needs."
//     },
//     {
//       icon: <FaMobileAlt />,
//       title: "Mobile App Development",
//       description: "Innovative mobile applications for iOS and Android platforms."
//     },
//     {
//       icon: <FaCloud />,
//       title: "Web Development",
//       description: "Scalable and secure cloud infrastructure and migration services."
//     },
//     {
//       icon: <FaChartLine />,
//       title: "UI/UX Designs",
//       description: "Unlock the power of your data with advanced analytics and insights."
//     }
//   ];

//   return (
//     <div className="py-16 bg-gray-100">
//       <div className="container mx-auto px-4">
//         <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {services.map((service, index) => (
//             <ServiceCard key={index} {...service} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Services;

import React from 'react';
import { FaLaptopCode, FaMobileAlt, FaGlobe, FaPalette } from 'react-icons/fa';

const ServiceCard = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center">
    <div className="text-4xl text-bs-blue mb-4 flex items-center justify-center">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const Services = () => {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: "Custom App Development",
      description: "Crafting personalized applications tailored to your business needs."
    },
    {
      icon: <FaMobileAlt />,
      title: "Cross-Platform Mobile Apps",
      description: "Seamless mobile experiences across both iOS and Android platforms."
    },
    {
      icon: <FaGlobe />,
      title: "Web Development",
      description: "Building responsive and dynamic websites to engage users across all devices."
    },
    {
      icon: <FaPalette />,
      title: "UI/UX Design",
      description: "Creating engaging, user-friendly interfaces for optimal user experiences."
    }
  ];

  return (
    <div className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;

