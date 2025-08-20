import Card from "./ui/Card"
import Button from "./ui/Button"

const ServicesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
  Our <span className="italic">Services</span> to Grow Your Business
</h2>


        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <Card className="p-8 hover:shadow-lg transition-shadow bg-white border-0">
            <div className="text-center p-0">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <img src="/strategy.png" alt="strategy-research" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Strategy & Research</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We develop comprehensive strategies based on thorough market research and analysis to ensure your
                business success.
              </p>
              <Button variant="link" className="text-red-500 hover:text-red-600 p-0 font-medium">
                Read More
              </Button>
            </div>
          </Card>

          <Card className="p-8 hover:shadow-lg transition-shadow bg-white border-0">
            <div className="text-center p-0">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <img src="/desginer.png" alt="" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Design & Development</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our expert team creates stunning designs and robust development solutions tailored to your business
                needs.
              </p>
              <Button variant="link" className="text-red-500 hover:text-red-600 p-0 font-medium">
                Read More
              </Button>
            </div>
          </Card>

          <Card className="p-8 hover:shadow-lg transition-shadow bg-white border-0">
            <div className="text-center p-0">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <img src="/social-media.png" alt="" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Management & Marketing</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Comprehensive management solutions and strategic marketing campaigns to accelerate your business growth.
              </p>
              <Button variant="link" className="text-red-500 hover:text-red-600 p-0 font-medium">
                Read More
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
