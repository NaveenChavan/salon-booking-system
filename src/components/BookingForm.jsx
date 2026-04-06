import { useState, useEffect } from "react";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    service: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [isConnected, setIsConnected] = useState(false);

  // YAHAN APNA NAYA APP SCRIPT URL PASTE KARNA
  const API_URL =
    "https://script.google.com/macros/s/AKfycbwB6viyMg1ANMgufMzo0q136OLnGKorA6ie72tGSAc_pj1mlKpJ7YH1r0JTEevFAelSJw/exec";

  const services = [
    "Classic Haircut - $35",
    "Beard Sculpting - $22",
    "Luxury Facial - $65",
    "Hair Color + Highlights - $95",
    "Brow Lamination - $45",
    "Keratin Smoothing - $120",
  ];

  useEffect(() => {
    const testConnection = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        if (data.status === "success") setIsConnected(true);
      } catch (err) {
        setIsConnected(false);
      }
    };
    testConnection();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.phone ||
      !formData.date ||
      !formData.time ||
      !formData.service
    ) {
      setMessage({ text: "Please fill all fields", type: "error" });
      setTimeout(() => setMessage({ text: "", type: "" }), 3000);
      return;
    }

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        // THE FIX: Changed from application/json to text/plain to bypass CORS
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.status === "success") {
        setMessage({
          text: `✅ Booking confirmed! ID: ${result.bookingId}`,
          type: "success",
        });
        setFormData({ name: "", phone: "", date: "", time: "", service: "" });
      } else {
        setMessage({
          text: `❌ ${result.message || "Booking failed"}`,
          type: "error",
        });
      }
    } catch (error) {
      setMessage({
        text: "❌ Network error. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
      setTimeout(() => setMessage({ text: "", type: "" }), 5000);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-accent">Reserve Your Moment</h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${isConnected ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
        >
          {isConnected ? "● Connected" : "● Offline"}
        </span>
      </div>
      {message.text && (
        <div
          className={`mb-4 p-3 rounded-lg ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
        >
          {message.text}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Full Name *"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary"
        />
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone Number *"
          className="w-full border border-gray-200 rounded-xl px-4 py-3"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="border border-gray-200 rounded-xl px-4 py-3"
          />
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="border border-gray-200 rounded-xl px-4 py-3"
          />
        </div>
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-xl px-4 py-3"
        >
          <option value="">Select a Service *</option>
          {services.map((s, i) => (
            <option key={i} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white font-semibold py-3 rounded-xl hover:bg-secondary transition disabled:opacity-50"
        >
          {loading ? "Booking..." : "Confirm Appointment →"}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
