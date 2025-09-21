 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-900 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="tel:+1234567890" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="mailto:info@company.com" className="bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700">✉️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Welcome to Our Professional World 🌐</h1>
        <p className="text-lg max-w-2xl mb-6 text-gray-100">
          We provide innovative solutions to grow your business with cutting-edge technology and creative strategies.
        </p>
        <a
          href="#services"
          className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          Explore Services
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Services</h2>
          <p className="text-gray-600 mb-12">We help you achieve your goals with our expertise.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">💼 Business Consulting</h3>
              <p>Expert advice to take your company to the next level.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🌐 Web Development</h3>
              <p>Modern websites with fast, responsive, and secure design.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📊 Digital Marketing</h3>
              <p>Boost your online presence and grow your audience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We are a team of professionals with a mission to bring creativity and technology together to empower businesses globally.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🚀 <h3 className="font-semibold mt-2">Innovative Solutions</h3>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🤝 <h3 className="font-semibold mt-2">Trusted Partnerships</h3>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🌍 <h3 className="font-semibold mt-2">Global Reach</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <p className="italic">"This company transformed our digital presence. Highly recommended!"</p>
              <h4 className="mt-4 font-semibold">- Sarah Johnson</h4>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <p className="italic">"Professional, reliable, and innovative team. A pleasure to work with."</p>
              <h4 className="mt-4 font-semibold">- Michael Smith</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-600 mb-8">We’d love to hear from you. Let’s work together!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@company.com" className="text-blue-600">info@company.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-blue-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-blue-600 text-white py-3 px-6 rounded-full hover:bg-blue-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Professional Company. All rights reserved.</p>
        <p>📧 info@company.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
