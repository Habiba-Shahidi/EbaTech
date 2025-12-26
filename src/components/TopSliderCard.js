import React, { useState, useEffect, useRef } from 'react'
import { useSpring, animated } from 'react-spring'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    id: 1,
    backgroundImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy0pb-Md-9udWP-DuGmsRio1nOXpbIOMFSWnGNtjmInvNPCiU41TPWi0f1T3tH130sZo8&usqp=CAU',
    content: [
      { id: 1, text: 'Welcome to EbaTech', delay: 0 },
      { id: 2, text: 'Innovative Solutions', delay: 3000 },
      { id: 3, text: 'For Your Business', delay: 5000 },
    ],
  },
  {
    id: 2,
    backgroundImage: 'https://images.saymedia-content.com/.image/ar_16:9%2Cc_fill%2Ccs_srgb%2Cfl_progressive%2Cq_auto:eco%2Cw_1200/MjAxNzE5OTgxMjA3OTg3ODU1/examples-of-digital-technology.jpg',
    content: [
      { id: 1, text: 'Cutting-Edge Technology', delay: 0 },
      { id: 2, text: 'Expert Team', delay: 3000 },
      { id: 3, text: 'Tailored Solutions', delay: 5000 },
    ],
  },
]

function AnimatedText({ text, isVisible }) {
  const animationProps = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(50px)',
    config: { tension: 120, friction: 14 },
  })

  return (
    <animated.h2 style={animationProps} className="text-4xl md:text-6xl font-bold mb-4">
      {text}
    </animated.h2>
  )
}

export default function TopSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const slideInterval = useRef(null)

  useEffect(() => {
    // Start showing the texts one by one
    const textTimer = setTimeout(() => {
      if (currentTextIndex < slides[currentSlide].content.length - 1) {
        setCurrentTextIndex((prevIndex) => prevIndex + 1)
      } else {
        // Move to the next slide after all texts are shown
        setTimeout(() => {
          setCurrentTextIndex(0)
          setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length)
        }, 2000) // Delay before changing the slide
      }
    }, slides[currentSlide].content[currentTextIndex].delay)

    return () => clearTimeout(textTimer)
  }, [currentTextIndex, currentSlide])

  const handlePrevSlide = () => {
    if (!isAnimating) {
      setCurrentTextIndex(0)
      setCurrentSlide((prevSlide) => (prevSlide - 1 + slides.length) % slides.length)
    }
  }

  const handleNextSlide = () => {
    if (!isAnimating) {
      setCurrentTextIndex(0)
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length)
    }
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <animated.div
        style={{
          backgroundImage: `url(${slides[currentSlide].backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="text-white text-center">
          {slides[currentSlide].content.map((item, index) => (
            <AnimatedText
              key={item.id}
              text={item.text}
              isVisible={index === currentTextIndex}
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

