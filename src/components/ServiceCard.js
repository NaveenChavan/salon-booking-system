import React, { useState } from "react";

const ServiceCard = ({ service }) => {
  const [imageError, setImageError] = useState(false);

  const fallbackImage =
    "https://via.placeholder.com/800x600?text=Service+Image";

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
      <div className="h-52 overflow-hidden bg-gray-200">
        <img
          src={imageError ? fallbackImage : service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          onError={() => setImageError(true)}
        />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-gray-800">{service.name}</h3>
          <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-semibold">
            ${service.price}
          </span>
        </div>
        <p className="text-gray-500 text-sm mt-2">{service.desc}</p>
        <div className="mt-3 inline-block text-xs font-medium text-stone-500 bg-stone-100 px-2 py-1 rounded-full">
          {service.category}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
