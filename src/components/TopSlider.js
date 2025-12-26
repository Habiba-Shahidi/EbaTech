// import React, { useState, useEffect, useRef } from 'react'
// import { useSpring, animated } from 'react-spring'
// import { ChevronLeft, ChevronRight } from 'lucide-react'

// const slides = [
//   {
//     id: 1,
//     backgroundImage: 'https://t4.ftcdn.net/jpg/03/08/69/75/360_F_308697506_9dsBYHXm9FwuW0qcEqimAEXUvzTwfzwe.jpg',
//     content: [
//       { id: 1, text: 'Welcome to EbaTech', delay: 500 },
//       { id: 2, text: 'Innovative Solutions', delay: 3000 },
//       { id: 3, text: 'For Your Business', delay: 5000 },
//     ],
//   },
//   {
//     id: 2,
//     backgroundImage: 'https://images.saymedia-content.com/.image/ar_16:9%2Cc_fill%2Ccs_srgb%2Cfl_progressive%2Cq_auto:eco%2Cw_1200/MjAxNzE5OTgxMjA3OTg3ODU1/examples-of-digital-technology.jpg',
//     content: [
//       { id: 1, text: 'Cutting-Edge Technology', delay: 50 },
//       { id: 2, text: 'Expert Team', delay: 3000 },
//       { id: 3, text: 'Tailored Solutions', delay: 5000 },
//     ],
//   },
// ]

// function AnimatedText({ text, isVisible }) {
//   const animationProps = useSpring({
//     opacity: isVisible ? 1 : 0,
//     transform: isVisible ? 'translateY(0px)' : 'translateY(50px)',
//     config: { tension: 120, friction: 14 },
//   })

//   return (
//     <animated.h2 style={animationProps} className="text-4xl md:text-6xl font-bold mb-4">
//       {text}
//     </animated.h2>
//   )
// }

// export default function TopSlider() {
//   const [currentSlide, setCurrentSlide] = useState(0)
//   const [currentTextIndex, setCurrentTextIndex] = useState(0)
//   const [isAnimating, setIsAnimating] = useState(false)
//   const slideTimer = useRef(null)

//   // Handle text animation sequence for each slide
//   useEffect(() => {
//     if (currentTextIndex < slides[currentSlide].content.length - 1) {
//       const textTimer = setTimeout(() => {
//         setCurrentTextIndex((prevIndex) => prevIndex + 1)
//       }, slides[currentSlide].content[currentTextIndex].delay)

//       return () => clearTimeout(textTimer)
//     } else {
//       // Once all texts are shown, move to the next slide after a delay
//       const slideChangeTimer = setTimeout(() => {
//         setCurrentTextIndex(0)
//         setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length)
//       }, 2000) // 2s delay before transitioning to the next slide

//       return () => clearTimeout(slideChangeTimer)
//     }
//   }, [currentTextIndex, currentSlide])

//   const handlePrevSlide = () => {
//     if (!isAnimating) {
//       setCurrentTextIndex(0)
//       setCurrentSlide((prevSlide) => (prevSlide - 1 + slides.length) % slides.length)
//     }
//   }

//   const handleNextSlide = () => {
//     if (!isAnimating) {
//       setCurrentTextIndex(0)
//       setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length)
//     }
//   }

//   return (
//     <div className="relative w-full h-screen overflow-hidden">
//       <animated.div
//         style={{
//           backgroundImage: `url(${slides[currentSlide].backgroundImage})`,
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//         }}
//         className="absolute inset-0 flex items-center justify-center"
//       >
//         <div className="text-white text-center">
//           {slides[currentSlide].content.map((item, index) => (
//             <AnimatedText
//               key={item.id}
//               text={item.text}
//               isVisible={index === currentTextIndex}
//             />
//           ))}
//         </div>
//       </animated.div>
//       <button
//         onClick={handlePrevSlide}
//         className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full"
//       >
//         <ChevronLeft className="w-6 h-6 text-black" />
//       </button>
//       <button
//         onClick={handleNextSlide}
//         className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full"
//       >
//         <ChevronRight className="w-6 h-6 text-black" />
//       </button>
//     </div>
//   )
// }


import React, { useState, useEffect, useRef } from 'react'
import { useSpring, animated } from 'react-spring'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    id: 1,
    backgroundImage: 'https://t4.ftcdn.net/jpg/03/08/69/75/360_F_308697506_9dsBYHXm9FwuW0qcEqimAEXUvzTwfzwe.jpg',
    headline: 'Software Development & IT Outsourcing Services',
    services: [
      { id: 1, icon: '💻', text: 'Web Development', delay: 1000 },
      { id: 2, icon: '📱', text: 'Mobile App Development', delay: 2000 },
      { id: 3, icon: '🎨', text: 'UI/UX Design', delay: 3000 },
      { id: 4, icon: '🛠️', text: 'Custom Development', delay: 4000 },
      { id: 5, icon: '🧑‍💼', text: 'Outsourcing Services', delay: 5000 },
    ],
  },
]

function ServiceBox({ icon, text, isVisible }) {
  const animationProps = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'scale(1)' : 'scale(0.9)',
    config: { tension: 170, friction: 20 },
  })

  return (
    <animated.div
      style={animationProps}
      className="bg-gray-800 text-white p-4 m-2 rounded-md flex items-center justify-center flex-col"
    >
      <div className="text-4xl">{icon}</div>
      <p className="mt-2 text-xl">{text}</p>
    </animated.div>
  )
}

export default function TopSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [visibleServices, setVisibleServices] = useState([])

  const { services, headline, backgroundImage } = slides[currentSlide]

  useEffect(() => {
    let timers = []

    services.forEach((service, index) => {
      const timer = setTimeout(() => {
        setVisibleServices((prev) => [...prev, service])
      }, service.delay)

      timers.push(timer)
    })

    return () => timers.forEach((timer) => clearTimeout(timer))
  }, [currentSlide])

  const handlePrevSlide = () => {
    setVisibleServices([])
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleNextSlide = () => {
    setVisibleServices([])
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <animated.div
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        className="absolute inset-0 flex flex-col items-center justify-start pt-12"
      >
        <h1 className="text-white text-5xl font-bold mb-8">{headline}</h1>
        <div className="grid grid-cols-3 gap-4">
          {visibleServices.map((service) => (
            <ServiceBox
              key={service.id}
              icon={service.icon}
              text={service.text}
              isVisible
            />
          ))}
        </div>
      </animated.div>
      <button
        onClick={handlePrevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full"
      >
        <ChevronLeft className="w-6 h-6 text-black" />
      </button>
      <button
        onClick={handleNextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full"
      >
        <ChevronRight className="w-6 h-6 text-black" />
      </button>
    </div>
  )
}


