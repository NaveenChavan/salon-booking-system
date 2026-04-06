const ServiceCard = ({ service }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
      <div className="h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-accent">{service.name}</h3>
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
            ${service.price}
          </span>
        </div>
        <p className="text-gray-600 text-sm mt-2">{service.desc}</p>
        <div className="flex justify-between items-center mt-3 text-sm text-gray-500">
          <span>⏱ {service.duration}</span>
          {service.popular && (
            <span className="bg-secondary/20 text-secondary px-2 py-0.5 rounded-full text-xs">
              🔥 Popular
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
