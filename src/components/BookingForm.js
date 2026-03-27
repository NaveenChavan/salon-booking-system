import React, { useState, useEffect } from "react";

const API_URL =
  "https://script.google.com/macros/s/AKfycbwBo_DdWkv0epAuwc5Mw_bxNP34sqOmVYQq6bz_MF01ygmZ4NmydfKtOVQlPhI3dk5AUA/exec";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    service: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    error: null,
    success: null,
    bookingId: null,
  });

  const [connectionStatus, setConnectionStatus] = useState("Checking...");

  const services = [
    "Haircut & Styling",
    "Hair Coloring",
    "Manicure & Pedicure",
    "Facial Treatment",
    "Massage Therapy",
    "Makeup Application",
  ];

  useEffect(() => {
    const testConnection = async () => {
      try {
        const response = await fetch(API_URL);
        if (response.ok) {
          setConnectionStatus("Connected");
        } else {
          setConnectionStatus("Offline");
        }
      } catch (error) {
        setConnectionStatus("Offline");
      }
    };

    testConnection();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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
      setStatus({
        ...status,
        error: "Please fill in all fields.",
        success: null,
      });
      return;
    }

    setStatus({ loading: true, error: null, success: null, bookingId: null });

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.status === "success") {
        setStatus({
          loading: false,
          error: null,
          success: "Booking successful!",
          bookingId: data.bookingId,
        });
        setFormData({
          name: "",
          phone: "",
          date: "",
          time: "",
          service: "",
        });
      } else {
        setStatus({
          loading: false,
          error: data.message || "Booking failed. Please try again.",
          success: null,
          bookingId: null,
        });
      }
    } catch (error) {
      setStatus({
        loading: false,
        error: "Network error. Please try again.",
        success: null,
        bookingId: null,
      });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Book an Appointment
        </h2>
        <span
          className={`text-sm px-2 py-1 rounded-full ${connectionStatus === "Connected" ? "bg-green-100 text-green-800" : connectionStatus === "Offline" ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-800"}`}
        >
          {connectionStatus}
        </span>
      </div>

      {status.error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
          {status.error}
        </div>
      )}

      {status.success && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md">
          <p>{status.success}</p>
          <p className="font-bold mt-1">Booking ID: {status.bookingId}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="(555) 123-4567"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Time
            </label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Service
          </label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a service</option>
            {services.map((service, index) => (
              <option key={index} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={status.loading || connectionStatus === "Offline"}
          className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-white font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${status.loading || connectionStatus === "Offline" ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {status.loading ? "Booking..." : "Book Appointment"}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
