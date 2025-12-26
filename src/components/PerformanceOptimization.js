import React from 'react';

const CheckIcon = () => (
  <svg className="w-8 h-8 text-green-500 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const ServiceCard = ({ title, description }) => (
  <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center">
    <CheckIcon />
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default function PerformanceOptimization() {
  const services = [
    {
      title: "Seamless Digital Transformation",
      description: "We help create a digital transformation roadmap for the seamless technological shift to boost scalability & flexibility"
    },
    {
      title: "Agile Approach",
      description: "Our agile approach allows us to be better equipped to fast pace the project life cycle and optimize project workflow"
    },
    {
      title: "Data Security & Compliance",
      description: "We help create a digital transformation roadmap for the seamless technological shift to boost scalability & flexibility"
    },
    {
      title: "Technical Expertise",
      description: "Helps us analyze project related risks & opportunities to provide exceptional products or solution"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-purple-600 p-8 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-12 leading-tight">
          Optimize Performance. Increase Operational<br />Efficiency. Stay Ahead of the Curve.
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
}
