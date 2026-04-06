import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-accent text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4">GLEAM STUDIO</h3>
          <p className="text-gray-300">Where beauty meets precision.</p>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/booking">Book Now</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-4">Contact</h4>
          <ul className="space-y-2 text-gray-300">
            <li>📞 +91 97311 33425</li>
            <li>✉️ hello@gleamstudio.com</li>
            <li>📍 123 Style Avenue, Downtown</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-4">Hours</h4>
          <p className="text-gray-300">
            Mon-Sat: 10am–8pm
            <br />
            Sun: 11am–5pm
          </p>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center py-4 text-gray-400 text-sm">
        © 2026 Gleam Studio. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
