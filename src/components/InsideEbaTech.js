import React from 'react';

const ImageSection = ({ title, imageSrc, description }) => (
  <div className="flex flex-col">
    <img src={imageSrc} alt={title} className="w-full h-64 object-cover rounded-t-lg" />
    <div className="bg-blue-600 p-6 rounded-b-lg">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-white">{description}</p>
    </div>
  </div>
);

export default function InsideEbaTech() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-4xl font-bold text-gray-700 mb-4">Inside EbaTech</h2>
          <p className="text-gray-600 leading-relaxed">
            We work together as one, devoting our heart and effort to creating one-of-a-kind, game-changing solutions to our clients' most complex tech challenges. We are on a journey to create a micro-services-driven world for better interoperability.
          </p>
        </div>
        <ImageSection
          title="Our People"
          imageSrc="assets/Images/team.jpg?height=300&width=400"
          description="We believe, we are inclusive This inclusivity provides us with individuality, high-spiritedness, and diversity that allows us to thrive collectively and achieve the desired goal effectively and efficiently."
        />
        <ImageSection
          title="Career"
          imageSrc="assets/Images/career.jpg?height=300&width=400"
          description="In all our activities and interaction, we adhere to the Golden Rule of being kind, cordial, fair, and caring. This provides a platform where we can grow and learn to give our best even in the most challenging environments."
        />
      </div>
    </div>
  );
}
