import Card from "./ui/Card"

const TestimonialSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
        <Card className="max-w-4xl mx-auto p-12 border-0 shadow-lg">
          <div className="text-center p-0">
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-6 h-6 text-yellow-400 mr-1">
                  ⭐
                </div>
              ))}
            </div>
            <blockquote className="text-xl text-gray-700 mb-8 italic leading-relaxed">
              "The investment we have at stake here is something like this: it requires real content in the design
              process, anything you reach a review point you'll end up reviewing and negotiating the content itself and
              not the design."
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full"></div>
              <div className="text-left">
                <div className="font-semibold text-gray-900 text-lg">Sarah Johnson</div>
                <div className="text-gray-600">Marketing Director</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

export default TestimonialSection
