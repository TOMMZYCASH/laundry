import Image from "next/image";
import {
  MessageSquare,
  Phone,
  Clock3,
  MapPin,
  ChevronDown,
} from "lucide-react";
import Navbar from "../components/navbar";

export default function ContactPage() {
  return (
    <main className="bg-[#F5F7FC] min-h-screen">
        <Navbar/>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h3 className="text-[#082567] text-xl font-semibold">
          Connect with Excellence
        </h3>

        <p className="mt-4 max-w-2xl mx-auto text-gray-600 text-lg">
          Experience premium laundry care with the touch of a button.
          Our team in Lagos is ready to rejuvenate your wardrobe.
        </p>
      </section>

      {/* Main Contact Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-[380px_1fr] gap-8">
          {/* Left Side */}
          <div className="space-y-6">
            {/* Instant Support */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h3 className="font-semibold text-[#082567] mb-6">
                Instant Support
              </h3>

              <div className="space-y-4">
                <button className="w-full bg-[#25D366] text-white py-4 rounded-xl flex items-center justify-center gap-3 font-medium">
                  <MessageSquare size={18} />
                  Chat on WhatsApp
                </button>

                <button className="w-full bg-[#082567] text-white py-4 rounded-xl flex items-center justify-center gap-3 font-medium">
                  <Phone size={18} />
                  Call Us Now
                </button>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-[#083B9A] text-white rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock3 size={20} />
                <h3 className="font-semibold text-lg">Business Hours</h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span>Mon - Fri</span>
                  <span>8:00 AM - 7:00 PM</span>
                </div>

                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span>Saturday</span>
                  <span>9:00 AM - 5:00 PM</span>
                </div>

                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <MapPin size={20} className="text-[#082567]" />
                <h3 className="font-semibold text-[#082567]">
                  Visit Our Hub
                </h3>
              </div>

              <p className="text-gray-600 leading-8">
                12 Admiralty Way,
                Lekki Phase 1,
                Lagos, Nigeria.
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl">
                <Image
                  src="/images/map.jpg"
                  alt="Location Map"
                  width={500}
                  height={300}
                  className="w-full h-[220px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="bg-white rounded-3xl p-10 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#082567]">
              Schedule a Pickup
            </h2>

            <p className="mt-3 text-gray-600">
              Fill out the details below and our logistics manager
              will contact you within 15 minutes.
            </p>

            <form className="mt-10 space-y-8">
              <div>
                <label className="block mb-3 font-medium text-[#082567]">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <label className="block mb-3 font-medium text-[#082567]">
                  Phone Number
                </label>

                <input
                  type="text"
                  placeholder="+234 000 000 0000"
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <label className="block mb-3 font-medium text-[#082567]">
                  Service Interest
                </label>

                <select className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none">
                  <option>Express Wash & Fold</option>
                  <option>Dry Cleaning</option>
                  <option>Alterations</option>
                  <option>Commercial Laundry</option>
                </select>
              </div>

              <div>
                <label className="block mb-3 font-medium text-[#082567]">
                  Notes (Optional)
                </label>

                <textarea
                  rows={5}
                  placeholder="Any special instructions for your garments?"
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 resize-none outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 transition text-white py-5 rounded-xl font-semibold"
              >
                Schedule Pickup Now
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#EDF3FF] py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-center text-3xl font-bold text-[#082567] mb-14">
            Common Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: "How long does express delivery take?",
                a: "Our express service guarantees your garments are ready and delivered within 24 hours of pickup.",
              },
              {
                q: "Do you handle delicate traditional attire?",
                a: "Yes, we specialize in Agbada, Lace, Ankara and delicate fabrics using premium cleaning methods.",
              },
              {
                q: "Is there a minimum order for free pickup?",
                a: "Free pickup and delivery are available for orders above ₦15,000 within Lagos Island and Mainland.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-[#082567]">
                    {faq.q}
                  </h3>

                  <ChevronDown size={20} />
                </div>

                <p className="mt-5 text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#082567] text-white">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-2xl font-bold">Tommzycash</h3>

            <p className="mt-2 text-blue-100">
              © 2024 Tommzycash Laundry Services.
              All rights reserved.
            </p>
          </div>

          <div className="flex gap-8 flex-wrap text-sm">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">FAQ</a>
            <a href="#">Careers</a>
          </div>
        </div>
      </footer>
    </main>
  );
}