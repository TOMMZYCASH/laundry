export default function Services() {
  const services = [
    "Laundry & Dry Cleaning",
    "Alterations",
    "Home Service",
    "Chemicals",
    "Consultancy",
  ];

  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Our Specialized Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold">
                {service}
              </h3>

              <p className="mt-4 text-gray-500">
                Professional cleaning services for every need.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

