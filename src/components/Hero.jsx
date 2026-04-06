import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Salon interior"
          className="w-full h-full object-cover brightness-50"
        />
      </div>
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-float">
          Style Meets
          <br />
          Sophistication
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Premium haircuts, facials & grooming. Elevate your aura.
        </p>
        <Link to="/booking" className="btn-primary inline-block">
          Book Your Slot →
        </Link>
      </div>
    </section>
  );
};

export default Hero;
