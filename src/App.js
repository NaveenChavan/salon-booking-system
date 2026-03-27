import { useState } from "react";
import Navbar from "./components/Navbar";
import ServiceCard from "./components/ServiceCard";
import BookingForm from "./components/BookingForm";
import "./App.css";

import haircutImg from "./images/haircut.jpg";
// Services Data
const servicesData = [
  {
    id: 1,
    name: "Classic Haircut",
    price: 35,
    category: "Hair",
    image: haircutImg,
    desc: "Precision cut & style",
  },
  {
    id: 2,
    name: "Beard Sculpting",
    price: 22,
    category: "Face",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Hot towel + shaping",
  },
  {
    id: 3,
    name: "Luxury Facial",
    price: 65,
    category: "Face",
    image:
      "https://images.pexels.com/photos/3998401/pexels-photo-3998401.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 4,
    name: "Hair Color + Highlights",
    price: 95,
    category: "Hair",
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Balayage & ombre experts",
  },
  {
    id: 5,
    name: "Brow Lamination",
    price: 45,
    category: "Face",
    image:
      "https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Perfect arches",
  },
  {
    id: 6,
    name: "Keratin Smoothing",
    price: 120,
    category: "Hair",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Frizz-free for months",
  },
];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeNav, setActiveNav] = useState("home");
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const filteredServices = servicesData.filter(
    (service) => activeFilter === "All" || service.category === activeFilter,
  );

  const handleBookingSuccess = () => {
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const WhatsAppButton = () => (
    <a
      href="https://wa.me/919731133425?text=Hello%20Gleam%20Studio%2C%20I%20want%20to%20book%20an%20appointment"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 flex items-center justify-center"
      style={{ animation: "pulse-wa 2s infinite" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="white"
      >
        <path d="M19.077 4.928C17.191 3.041 14.683 2 12.006 2c-5.514 0-10 4.486-10 10 0 1.767.462 3.505 1.341 5.033L2 22l5.088-1.326c1.475.802 3.137 1.226 4.847 1.226h.004c5.514 0 10-4.486 10-10 0-2.677-1.042-5.184-2.93-7.072zM12.006 20c-1.496 0-2.965-.394-4.245-1.139l-.304-.18-3.022.788.806-2.944-.186-.316A7.946 7.946 0 0 1 4 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
        <path d="M16.302 14.357c-.225-.112-1.332-.657-1.539-.732-.206-.075-.357-.112-.507.112s-.58.732-.711.882c-.131.15-.262.169-.487.056s-.95-.35-1.809-1.113c-.669-.597-1.121-1.335-1.252-1.56-.131-.225-.014-.347.099-.459.1-.1.225-.262.337-.393.112-.131.15-.225.225-.374.075-.15.037-.281-.019-.393-.056-.112-.507-1.222-.694-1.674-.184-.448-.372-.374-.507-.374-.131 0-.281-.019-.431-.019s-.394.056-.6.281c-.206.225-.787.769-.787 1.875 0 1.106.805 2.175.918 2.325.112.15 1.584 2.419 3.837 3.391.536.232.955.369 1.281.472.538.169 1.028.144 1.416.087.432-.063 1.332-.544 1.519-1.069.187-.525.187-.975.131-1.069-.056-.094-.206-.15-.431-.262z" />
      </svg>
    </a>
  );

  return (
    <div className="min-h-screen">
      <Navbar activeLink={activeNav} setActiveLink={setActiveNav} />

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen max-h-[700px] md:max-h-[85vh] flex items-center relative"
        style={{
          backgroundImage:
            "linear-gradient(97deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 100%), url('https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Style meets
            <br /> sophistication
          </h1>
          <p className="text-lg md:text-xl mt-4 max-w-xl text-gray-100">
            Premium haircuts, facials & grooming. Elevate your aura.
          </p>
          <button
            onClick={() =>
              document
                .getElementById("booking")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-8 bg-white text-stone-800 px-8 py-3 rounded-full font-semibold text-lg shadow-xl hover:bg-amber-50 transition hover:scale-105"
          >
            Book Your Slot →
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-amber-600 font-semibold tracking-wide">
            INDULGE IN EXCELLENCE
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gray-800">
            Signature Services
          </h2>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["All", "Hair", "Face"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2 rounded-full border-2 font-medium transition-all ${activeFilter === cat ? "bg-amber-700 text-white border-amber-700" : "border-gray-300 bg-white text-gray-700 hover:border-amber-400"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Booking Section */}
      <section
        id="booking"
        className="py-16 bg-gradient-to-br from-amber-50 to-stone-100"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800">
                Book an <span className="text-amber-700">appointment</span>
              </h2>
              <p className="text-gray-600">
                Walk-ins welcome, but reservations ensure your preferred time
                slot. Fill the form and our stylist will confirm.
              </p>
              <div className="bg-white/60 p-5 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="bg-amber-100 p-3 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6 text-amber-700"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-bold">Visit Us</p>
                  <p className="text-gray-500">123 Style Avenue, Downtown</p>
                </div>
              </div>
            </div>
            <BookingForm onBookingSuccess={handleBookingSuccess} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-stone-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">GLEAM STUDIO</h3>
            <p className="text-stone-400 mt-2">Where beauty meets precision</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-stone-300">
              <li>Home</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Hours</h4>
            <p className="mt-3 text-stone-300">
              Mon-Sat: 10am – 8pm
              <br />
              Sunday: 11am – 5pm
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Connect</h4>
            <p className="mt-3 text-stone-300">
              📞 +91 97311 33425
              <br />
              ✉️ hello@gleamstudio.com
            </p>
          </div>
        </div>
        <div className="border-t border-stone-800 mt-10 pt-6 text-center text-stone-500 text-sm">
          © 2026 Gleam Studio — Modern grooming. All rights reserved.
        </div>
      </footer>

      <WhatsAppButton />

      {showSuccessToast && (
        <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-green-700 text-white px-6 py-3 rounded-full shadow-xl text-sm font-semibold z-50 animate-bounce">
          ✨ Appointment booked! We'll contact you soon ✨
        </div>
      )}

      <style>{`
        @keyframes pulse-wa {
          0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
          70% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
          100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
        }
        .animate-bounce {
          animation: bounce 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}

export default App;
