import Image from "next/image";

import {
  Quote,
  Eye,
  Shield,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "@/app/footer";

export default function AboutPage() {
  return (
    <main className="bg-[#F5F7FC]">
        <Navbar/>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block bg-sky-100 text-sky-700 text-xs px-4 py-2 rounded-full">
              ESTABLISHED 2018
            </span>

            <h1 className="mt-8 text-5xl font-bold text-[#082567] leading-tight">
              Redefining Fabric Care
              <br />
              in Lagos.
            </h1>

            <p className="mt-6 text-gray-600 max-w-lg">
              We started with a single machine and a vision: to provide the
              most meticulous, reliable laundry experience for Nigeria's
              discerning professionals.
            </p>

            <div className="flex gap-10 mt-10">
              <div>
                <h3 className="text-4xl font-bold text-[#082567]">2,000+</h3>
                <p className="text-sm text-gray-500">Happy Customers</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-[#082567]">50k+</h3>
                <p className="text-sm text-gray-500">Garments Cleaned</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#0A1F4D] to-[#112B66] rounded-[32px] p-6 shadow-xl">
            <Image
              src="/529e4434bcdbd7436caeea067fbb46d0.jpg"
              alt="Laundry Professional"
              width={700}
              height={800}
              className="rounded-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold text-[#082567] mb-12">
              Our Journey
            </h2>

            <div className="space-y-10 relative">
              <div className="absolute left-2 top-2 h-full w-[2px] bg-sky-200"></div>

              <div className="relative pl-10">
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-[#082567]" />
                <h3 className="font-semibold text-xl">
                  2018: The Local Startup
                </h3>
                <p className="text-gray-600 mt-2">
                  Founded in a small garage in Ikeja, Tommzyycash began with a
                  promise to treat every shirt as if it were our own.
                </p>
              </div>

              <div className="relative pl-10">
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-sky-500" />
                <h3 className="font-semibold text-xl">
                  2020: Scaling Excellence
                </h3>
                <p className="text-gray-600 mt-2">
                  Expanded operations and introduced eco-friendly detergents
                  and advanced pressing technology.
                </p>
              </div>

              <div className="relative pl-10">
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-sky-500" />
                <h3 className="font-semibold text-xl">
                  Today: A Premium Landmark
                </h3>
                <p className="text-gray-600 mt-2">
                  Serving over 2,000 households across Lagos with luxury fabric
                  care and corporate dry cleaning.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#EEF3FD] rounded-3xl p-10 flex flex-col justify-center">
            <Quote className="text-sky-600 w-10 h-10" />

            <h3 className="text-4xl italic font-semibold text-[#082567] mt-6">
              "Our goal wasn't just to wash clothes, but to give our clients
              back their most valuable asset: time."
            </h3>

            <div className="flex items-center gap-4 mt-8">
              <Image
                src="/images/ceo.jpg"
                alt="CEO"
                width={50}
                height={50}
                className="rounded-full"
              />

              <div>
                <p className="font-semibold">Tunde Adeyemi</p>
                <p className="text-sm text-gray-500">Founder & CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#082567]">
              Values that Drive Us
            </h2>

            <p className="text-gray-500 mt-4">
              We combine traditional craftsmanship with modern efficiency.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="bg-[#0B43A8] text-white rounded-3xl p-8 lg:col-span-2">
              <Shield className="w-8 h-8 mb-6" />

              <h3 className="text-2xl font-semibold">
                Our Mission: Freshness & Sustainability
              </h3>

              <p className="mt-5 text-blue-100">
                To provide a superior laundry experience using state-of-the-art
                technology and eco-friendly practices.
              </p>

              <p className="mt-10 text-sm uppercase tracking-wider">
                Premium Quality
              </p>
            </div>

            <div className="bg-[#DCE8FC] rounded-3xl p-8">
              <Eye className="w-8 h-8 text-[#082567]" />

              <h3 className="text-2xl font-semibold text-[#082567] mt-6">
                Our Vision
              </h3>

              <p className="mt-5 text-gray-600">
                To be the undisputed leader in textile maintenance across West
                Africa.
              </p>

              <button className="flex items-center gap-2 mt-10 text-[#082567] font-medium">
                Learn More
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="bg-[#DCE8FC] rounded-3xl p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-sky-400 flex items-center justify-center mx-auto">
                <Sparkles className="text-white" />
              </div>

              <h3 className="text-2xl font-semibold mt-6 text-[#082567]">
                Reliability
              </h3>

              <p className="text-gray-600 mt-4">
                99.9% on-time delivery rate supported by our logistics system.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8">
              <h3 className="text-2xl font-semibold text-[#082567]">
                Unmatched Hygiene
              </h3>

              <p className="mt-4 text-gray-600">
                Medical-grade sanitation processes for all garments and linens.
              </p>

              <div className="flex gap-3 mt-6">
                <span className="bg-[#EEF3FD] px-4 py-2 rounded-lg text-sm">
                  Sanitized
                </span>

                <span className="bg-[#EEF3FD] px-4 py-2 rounded-lg text-sm">
                  Odor-Free
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/towels.jpg"
                alt="Fresh Towels"
                width={500}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center flex-wrap gap-6 mb-14">
            <div>
              <h2 className="text-4xl font-bold text-[#082567]">
                The Specialists Behind Your Style
              </h2>

              <p className="text-gray-600 mt-4 max-w-xl">
                Our team consists of certified textile experts who understand
                every fabric.
              </p>
            </div>

            <button className="bg-[#DCE8FC] px-6 py-3 rounded-xl text-[#082567]">
              Join Our Team
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Sarah Okonkwo",
                role: "Senior Fabric Analyst",
                image: "/7de4c4c91b6a68c6f4f59065e3efc700.jpg",
              },
              {
                name: "Ibrahim Musa",
                role: "Operations Manager",
                image: "/bb75bbb401e21874887dd0bf368bb1e1.jpg",
              },
              {
                name: "Grace Peters",
                role: "Head of QA",
                image: "/adc7937efda6bb2e90ca0c995bc94f42.jpg",
              },
              {
                name: "David Etim",
                role: "Customer Success",
                image: "/3c2badd0b9688bcb810ef699afc3f7c1.jpg",
              },
            ].map((member, index) => (
              <div key={index}>
                <Image
                  src={member.image}
                  alt={member.name}
                  width={400}
                  height={500}
                  className="rounded-3xl h-[320px] object-cover"
                />

                <h3 className="font-semibold text-xl mt-5">
                  {member.name}
                </h3>

                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      

          <Footer/>
    </main>
  );
}