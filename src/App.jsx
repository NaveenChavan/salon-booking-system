import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import ServiceCard from "./components/ServiceCard";
import BookingForm from "./components/BookingForm";
import WhatsAppButton from "./components/WhatsAppButton";
import { servicesData } from "./data/servicesData";
import { useState } from "react";

// Simple pages inside App.jsx to avoid extra files
const ServicesPage = () => {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All"
      ? servicesData
      : servicesData.filter((s) => s.category === filter);
  return (
    <div className="pt-28 max-w-7xl mx-auto px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
        Our Services
      </h1>
      <div className="flex justify-center gap-4 mb-12">
        {["All", "Hair", "Face"].map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-6 py-2 rounded-full font-medium transition-all ${filter === c ? "bg-primary text-white" : "bg-gray-100 text-accent hover:bg-gray-200"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

const ContactPage = () => (
  <div className="pt-28 max-w-7xl mx-auto px-4">
    <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
      Contact Us
    </h1>
    <div className="grid md:grid-cols-2 gap-12">
      <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
        <h3 className="text-xl font-bold">Get in Touch</h3>
        <div className="space-y-4">
          <div>
            <p className="font-medium">📍 Visit Us</p>
            <p className="text-gray-600">123 Style Avenue, Downtown</p>
          </div>
          <div>
            <p className="font-medium">📞 Call Us</p>
            <p className="text-gray-600">+91 97311 33425</p>
          </div>
          <div>
            <p className="font-medium">✉️ Email</p>
            <p className="text-gray-600">hello@gleamstudio.com</p>
          </div>
          <div>
            <p className="font-medium">🕒 Hours</p>
            <p className="text-gray-600">
              Mon-Sat: 10am-8pm
              <br />
              Sun: 11am-5pm
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.803215408842!2d74.2853781!3d16.7046632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc93b0c0a8c8b8f%3A0x3c5f8c8e8c8e8c8e!2sSalon!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Salon Map"
          className="rounded-xl"
        ></iframe>
      </div>
    </div>
  </div>
);

const BookingPage = () => (
  <div className="pt-28 max-w-4xl mx-auto px-4">
    <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
      Book Your Appointment
    </h1>
    <p className="text-center text-gray-600 mb-12">
      Secure your preferred time slot with our experts.
    </p>
    <BookingForm />
  </div>
);

const HomePage = () => {
  const featured = servicesData.filter((s) => s.popular).slice(0, 3);
  return (
    <>
      <Hero />
      <section className="py-20 max-w-7xl mx-auto px-4">
        <h2 className="section-title">Signature Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
        <div className="text-center mt-12">
          <a href="/services" className="btn-outline inline-block">
            View All Services →
          </a>
        </div>
      </section>
    </>
  );
};

function App() {
  return (
    <Router>
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/booking" element={<BookingPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </Router>
  );
}

export default App;
