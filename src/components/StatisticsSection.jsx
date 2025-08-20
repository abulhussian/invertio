const StatisticsSection = () => {
  return (
    <section className="relative py-20 bg-gray-50">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/world-map.jpg"
          alt="World Map"
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 lg:px-12 text-center text-white">
        <h2 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
          We Completed <span className="text-blue-400">25+</span> Projects Yearly
          <br />
          Successfully & Counting
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-5xl lg:text-6xl font-bold text-red-400 mb-2">25+</div>
            <div className="text-lg">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-5xl lg:text-6xl font-bold text-red-400 mb-2">25+</div>
            <div className="text-lg">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-5xl lg:text-6xl font-bold text-red-400 mb-2">48+</div>
            <div className="text-lg">Expert Members</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatisticsSection
