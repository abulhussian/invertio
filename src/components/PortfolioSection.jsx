import { useState, useRef } from "react"
import Slider from "react-slick"
import { motion } from "framer-motion"
import Button from "./ui/Button"
import { ChevronLeft, ChevronRight } from "lucide-react"

import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

// Portfolio Data
const works = [
  {
    id: 1,
    title: "QATAR MOEHE",
    description: "Ministry Of Education Reward Portal",
    image: "/client-01.png",
  },
  {
    id: 2,
    title: "BALADI EXPRESS MART",
    description: "Modern retail brand delivering convenience and affordability in QATAR.",
    image: "/client-02.jpeg",
  },
  {
    id: 3,
    title: "SINGLEVIEW ",
    description: "Your single solution for open banking.",
    image: "/clients-03.png",
  },
  {
    id: 4,
    title: "SAMSA EXPRESS",
    description: "Saudi Arabian logistics company specializing in fast delivery.",
    image: "/clients-04.png",
  },
  {
    id: 5,
    title: "AI-PILOT",
    description: "AI to revolutionize child height measurement.",
    image: "/client-05.png",
  },
]

const PortfolioSection = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const sliderRef = useRef(null)

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
    beforeChange: (_, next) => setActiveIndex(next),
  }

  return (
    <section className="relative w-full bg-gray-50 overflow-hidden py-20">
      {/* Header (separate from carousel) */}
      <div className="container mx-auto px-6 lg:px-12 text-center mb-12">
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
          Check some of our <br />
          <span className="text-blue-600">Recent Works</span>
        </h2>
      </div>

      {/* Carousel */}
      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Left Arrow */}
        <button
          onClick={() => sliderRef.current.slickPrev()}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-3 z-20"
        >
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => sliderRef.current.slickNext()}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-3 z-20"
        >
          <ChevronRight className="w-6 h-6 text-gray-800" />
        </button>

        <Slider ref={sliderRef} {...settings} className="h-full">
          {works.map((work, index) => (
            <div key={work.id} className="flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{
                  opacity: activeIndex === index ? 1 : 0.5,
                  y: activeIndex === index ? 0 : 20,
                }}
                transition={{ duration: 0.6 }}
                className="relative rounded-2xl shadow-2xl w-full lg:w-3/4 h-[70vh] overflow-hidden flex items-center justify-center text-center mx-auto"
              >
                {/* Background Image */}
                <img
                  src={work.image}
                  alt={work.title}
                  className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Content */}
                <div className="relative z-10 text-white p-12">
                  <h3 className="text-4xl font-bold mb-4">{work.title}</h3>
                  <p className="text-lg mb-6 max-w-xl mx-auto">{work.description}</p>
                  <Button variant="default" className="bg-white text-[#05164d] hover:bg-blue-100 hover:text-white">
                    View Project
                  </Button>
                </div>
              </motion.div>
            </div>
          ))}
        </Slider>
      </div>

      {/* "View All Works" Button */}
      <div className="text-center mt-10">
        <Button variant="link" className="text-blue-600 hover:text-blue-700 font-medium">
          View All Works
        </Button>
      </div>
    </section>
  )
}

export default PortfolioSection
