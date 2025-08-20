const Header = () => {
  return (
    <header className="bg-[#05164d] py-5 absolute mx-auto px-10 sticky top-0 z-50">
      <nav className="flex items-center justify-between px-6 py-4 lg:px-12">
        <div className="text-2xl font-bold text-white">
          <img src="/dark_invertio_logo.png" alt="Invertio-logo" className=" w-52" />
        </div>
        <div className="hidden md:flex items-center space-x-12">
          <a href="#home" className="text-white transition-colors font-medium">
            Home
          </a>
          <a href="#about" className="text-white hover:text-gray-900 transition-colors font-medium">
            About Us
          </a>
          <a href="#blog" className="text-white hover:text-gray-900 transition-colors font-medium">
            Blog
          </a>
          <a href="#pages" className="text-white hover:text-gray-900 transition-colors font-medium">
            Pages
          </a>
          <a href="#contact" className="text-white hover:text-gray-900 transition-colors font-medium">
            Contact Us
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Header
