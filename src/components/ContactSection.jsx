import Button from "./ui/Button"

const ContactSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">Have any Question about Us?</h2>
        <Button className="bg-teal-400 hover:bg-teal-500 text-white px-8 py-3 rounded-full text-lg font-medium">
          Contact Us
        </Button>
      </div>
    </section>
  )
}

export default ContactSection
