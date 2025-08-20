import Card from "./ui/Card"
import Button from "./ui/Button"
import Badge from "./ui/Badge"

const PricingSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-16 leading-tight">
          Simple <span className="text-blue-600">and</span> Transparent Pricing
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Plan */}
          <Card className="p-8 hover:shadow-lg transition-shadow border border-gray-200">
            <div className="text-center p-0">
              <h3 className="text-xl font-semibold mb-6 text-gray-900">Free Plan</h3>
              <div className="text-5xl font-bold text-gray-900 mb-2">$0</div>
              <div className="text-gray-600 mb-8">Per Month</div>
              <ul className="space-y-4 mb-8 text-gray-600">
                <li>Basic Support</li>
                <li>1 Project</li>
                <li>Email Support</li>
                <li>Basic Features</li>
              </ul>
              <Button
                variant="outline"
                className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              >
                Start Free Trial
              </Button>
            </div>
          </Card>

          {/* Pro Plan */}
          <Card className="p-8 bg-gradient-to-br from-purple-600 to-blue-600 text-white hover:shadow-lg transition-shadow relative border-0">
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-teal-400 text-white border-0">
              Most Popular
            </Badge>
            <div className="text-center p-0">
              <h3 className="text-xl font-semibold mb-6">Pro Plan</h3>
              <div className="text-5xl font-bold mb-2">$9</div>
              <div className="opacity-80 mb-8">Per Month</div>
              <ul className="space-y-4 mb-8 opacity-90">
                <li>Priority Support</li>
                <li>10 Projects</li>
                <li>Phone & Email Support</li>
                <li>Advanced Features</li>
                <li>Analytics Dashboard</li>
              </ul>
              <Button className="w-full bg-teal-400 hover:bg-teal-500 text-white border-0">Get Started Now</Button>
            </div>
          </Card>

          {/* Business Plan */}
          <Card className="p-8 hover:shadow-lg transition-shadow border border-gray-200">
            <div className="text-center p-0">
              <h3 className="text-xl font-semibold mb-6 text-gray-900">Business Plan</h3>
              <div className="text-5xl font-bold text-gray-900 mb-2">$39</div>
              <div className="text-gray-600 mb-8">Per Month</div>
              <ul className="space-y-4 mb-8 text-gray-600">
                <li>24/7 Support</li>
                <li>Unlimited Projects</li>
                <li>Dedicated Manager</li>
                <li>All Features</li>
                <li>Custom Integration</li>
              </ul>
              <Button
                variant="outline"
                className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              >
                Start Free Trial
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default PricingSection
