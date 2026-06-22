import Image from "next/image";
import Footer from "@/app/footer";
import {
  Shirt,
  Scissors,
  FlaskConical,
  Home,
  CheckCircle,
  Package,
  Droplets,
  Truck,
} from "lucide-react";
import Navbar from "@/app/components/navbar";

export default function ServicesPage() {
  return (
    <main className="bg-[#F5F7FC]">

        <Navbar/>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center">
          <span className="inline-block bg-sky-100 text-sky-700 text-xs font-medium px-4 py-2 rounded-full">
            PREMIUM CARE FOR YOUR FABRICS
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-bold text-[#082567]">
            Expert Garment Care & Lifestyle Services
          </h1>

          <p className="mt-5 max-w-3xl mx-auto text-gray-600 text-lg">
            Experience the zenith of fabric hygiene and precision. From daily
            laundry to industrial consultancy, we treat every fiber with
            technological reliability.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl shadow-lg">
          <Image
            src="/95d29b25999634ec4cddf5d01fc1a54d.jpg"
            alt="Laundry Facility"
            width={1400}
            height={700}
            className="w-full h-[500px] object-cover"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-bold text-[#082567]">
              Our Service Ecosystem
            </h2>

            <p className="mt-4 text-gray-600 max-w-xl">
              A comprehensive suite of solutions tailored for the affluent
              Nigerian lifestyle, ensuring your wardrobe and home remain
              pristine.
            </p>
          </div>

          <div className="hidden md:flex gap-3">
            <button className="w-10 h-10 rounded-full border border-blue-700 text-blue-700">
              ←
            </button>

            <button className="w-10 h-10 rounded-full bg-blue-800 text-white">
              →
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Laundry Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <Shirt className="w-8 h-8 text-blue-800" />

            <h3 className="mt-6 text-2xl font-semibold text-[#082567]">
              Laundry & Dry Cleaning
            </h3>

            <p className="mt-4 text-gray-600">
              Precision care for everything from daily wear to couture.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex gap-3">
                <CheckCircle className="text-sky-500 w-5 h-5" />
                <span>Eco-wash & Iron (24–48 Hours)</span>
              </div>

              <div className="flex gap-3">
                <CheckCircle className="text-sky-500 w-5 h-5" />
                <span>Specialized Solvents & Hand Finish</span>
              </div>
            </div>

            <p className="mt-8 text-sm text-gray-500">Starting from</p>

            <h4 className="text-3xl font-bold text-[#082567]">₦2,500</h4>
          </div>

          {/* Image Card */}
          <div className="overflow-hidden rounded-3xl shadow-sm">
            <Image
              src="/54cdd30312f80e4cd5058d231ffa7a55.jpg"
              alt="Garment Care"
              width={600}
              height={700}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Alterations */}
          <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col justify-between">
            <div>
              <Scissors className="w-8 h-8 text-blue-800" />

              <h3 className="mt-6 text-2xl font-semibold text-[#082567]">
                Alterations
              </h3>

              <p className="mt-4 text-gray-600">
                Bespoke tailoring and invisible repairs to ensure your garments
                fit perfectly.
              </p>

              <ul className="mt-5 list-disc pl-5 text-gray-700 space-y-2">
                <li>Hemming & Resizing</li>
                <li>Invisible Mending</li>
                <li>Zipper & Button Repair</li>
              </ul>

              <div className="mt-8 border-t pt-5">
                <p className="text-sm text-gray-500">Turnaround</p>
                <h4 className="font-semibold">3–5 Days</h4>
              </div>
            </div>

            <button className="self-end w-12 h-12 rounded-full bg-blue-800 text-white text-xl">
              +
            </button>
          </div>

          {/* Home Cleaning */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm lg:col-span-1">
            <Image
              src="/529e4434bcdbd7436caeea067fbb46d0.jpg"
              alt="Home Cleaning"
              width={600}
              height={400}
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <Home className="w-7 h-7 text-blue-800" />

              <h3 className="mt-4 text-2xl font-semibold text-[#082567]">
                Home Cleaning Services
              </h3>

              <p className="mt-4 text-gray-600">
                Deep cleaning for curtains, upholstery and carpets.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-500">Curtains</p>
                  <p className="font-semibold">From ₦15,000</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-500">Upholstery</p>
                  <p className="font-semibold">From ₦25,000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Consultancy */}
          <div className="lg:col-span-2 bg-[#083B9A] text-white rounded-3xl p-10">
            <FlaskConical className="w-8 h-8" />

            <h3 className="mt-6 text-3xl font-semibold">
              Chemicals & Consultancy
            </h3>

            <p className="mt-4 text-blue-100 max-w-2xl">
              For hospitality and industrial clients. Specialized laundry
              chemical supply and process optimization audits.
            </p>

            <div className="grid md:grid-cols-2 gap-5 mt-8">
              <div className="bg-white/10 rounded-xl p-5">
                <h4 className="font-semibold">Efficiency Audit</h4>
                <p className="text-sm text-blue-100 mt-2">
                  Optimize internal laundry flow and reduce costs.
                </p>
              </div>

              <div className="bg-white/10 rounded-xl p-5">
                <h4 className="font-semibold">Bulk Chemical Supply</h4>
                <p className="text-sm text-blue-100 mt-2">
                  Premium-grade eco-solvents and detergents.
                </p>
              </div>
            </div>

            <button className="mt-10 border border-white rounded-xl px-8 py-4 font-medium hover:bg-white hover:text-blue-900 transition">
              Speak with a Consultant
            </button>
          </div>
        </div>
      </section>

      {/* Tracking Section */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-white rounded-3xl p-10 shadow-sm">
          <h2 className="text-center text-4xl font-bold text-[#082567]">
            Track Your Request
          </h2>

          <p className="text-center text-gray-600 mt-3">
            Real-time status of your garments in our care.
          </p>

          <div className="mt-12 flex flex-wrap justify-center items-center gap-6">
            {[
              {
                icon: CheckCircle,
                title: "Picked Up",
                time: "10:30 AM",
              },
              {
                icon: Package,
                title: "Sorting",
                time: "12:45 PM",
              },
              {
                icon: Droplets,
                title: "Washing",
                time: "In Progress",
              },
              {
                icon: Shirt,
                title: "Ironing",
                time: "Pending",
              },
              {
                icon: Truck,
                title: "Out for Delivery",
                time: "Pending",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-blue-900 text-white flex items-center justify-center">
                  <item.icon />
                </div>

                <h4 className="mt-3 font-medium">{item.title}</h4>

                <p className="text-sm text-gray-500">{item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    <Footer/>
  
    </main>
  );
}