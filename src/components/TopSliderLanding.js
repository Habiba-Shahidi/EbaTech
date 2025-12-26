import React from 'react'
import TopSlider from './TopSlider'
import TopSliderCard from './TopSliderCard'

export default function TopSliderLanding() {
  return (
    <div>
      <TopSlider />
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TopSliderCard
              title="Web Development"
              description="Custom web solutions tailored to your needs."
              imageUrl="https://ishatechnology.com/wp-content/uploads/2023/05/web-development.jpg"
            />
            <TopSliderCard
              title="Mobile App Development"
              description="Innovative mobile apps for iOS and Android."
              imageUrl="https://ishatechnology.com/wp-content/uploads/2023/05/mobile-app-development.jpg"
            />
            <TopSliderCard
              title="Cloud Solutions"
              description="Scalable and secure cloud infrastructure."
              imageUrl="https://ishatechnology.com/wp-content/uploads/2023/05/cloud-solutions.jpg"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
