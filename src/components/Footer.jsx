const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="text-2xl font-bold mb-4">
              <img src="/dark_invertio_logo.png" alt="invertio Logo" className="w-52" />
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Helping businesses grow through innovative strategies and expert guidance.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10  rounded-full hover:bg-gray-600 transition-colors cursor-pointer">
                <img src="/facebook.png" alt="Facebook" color="white" />
              </div>
              <div className="w-10 h-10  rounded-full hover:bg-gray-600 transition-colors cursor-pointer">
                <img src="/instagram.png" alt="Instagram" color="white" />
              </div>
              <div className="w-10 h-10  rounded-full hover:bg-gray-600 transition-colors cursor-pointer">
                <img src="/youtube.png" alt="YouTube" color="white" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">About</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Team
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  News
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Solutions</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Strategy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Marketing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Company</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Invertio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
