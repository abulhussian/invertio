const AboutSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          <div className="relative">
            <div className="bg-gradient-to-br from-[#05164d] to-purple-600 rounded-2xl p-2 h-96">
              <div className="bg-black rounded-xl h-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 ">
                <img src="/about-image.jpg" alt="about" /></div>
                
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              You can't start something amazing without <span className="italic text-blue-600">first envisioning</span>
              <br />
              its potential
            </h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Our team has extensive experience in helping businesses realize their full potential through innovative
              strategies and cutting-edge solutions. We believe that every business has the capacity for greatness.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 font-medium">Brand Development</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 font-medium">Digital Strategy</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 font-medium">Growth Optimization</span>
              </div>
            </div>

            {/* <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-gray-900">John Smith</div>
              <div className="text-gray-600">CEO & Founder</div>
            </div>
            <div className="mt-4 text-gray-400 italic">[Signature]</div> */}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
