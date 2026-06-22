import {
  Rocket,
  Bike,
  BadgeCheck,
  Shield,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Rocket />,
      title: "Same-Day Service",
      sub: "Fast & Reliable",
    },
    {
      icon: <Bike />,
      title: "Free Pickup",
      sub: "At your doorstep",
    },
    {
      icon: <BadgeCheck />,
      title: "Experienced",
      sub: "Professional Care",
    },
    {
      icon: <Shield />,
      title: "Eco-Friendly",
      sub: "Non-toxic Chemicals",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

        {features.map((item, index) => (
          <div key={index}>
            <div className="flex justify-center text-blue-900">
              {item.icon}
            </div>

            <h3 className="font-semibold mt-3">
              {item.title}
            </h3>

            <p className="text-gray-500 text-sm">
              {item.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}