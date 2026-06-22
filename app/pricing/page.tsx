import Image from "next/image";
import {
  CheckCircle,
  Plus,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "@/app/footer";

export default function PricingPage() {
  return (
    <main className="bg-[#F4F7FD]">
        <Navbar/>
      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-[#082567]">
            Transparent Pricing for Premium Care
          </h1>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
            High-end garment care tailored to your lifestyle. No hidden fees,
            just pristine results and total reliability for every thread.
          </p>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          <button className="px-6 py-3 rounded-full bg-[#082567] text-white">
            Laundry
          </button>

          <button className="px-6 py-3 rounded-full bg-[#E6EBF5]">
            Dry Cleaning
          </button>

          <button className="px-6 py-3 rounded-full bg-[#E6EBF5]">
            Alterations
          </button>

          <button className="px-6 py-3 rounded-full bg-[#E6EBF5]">
            Commercial
          </button>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full">
            <thead className="bg-[#EAF1FB]">
              <tr>
                <th className="text-left p-5 font-medium">Item Type</th>
                <th className="text-left p-5 font-medium">Description</th>
                <th className="text-right p-5 font-medium">Price per Unit</th>
              </tr>
            </thead>

            <tbody>
              {[
                [
                  "Shirts (Wash & Fold)",
                  "Standard cotton, linen, or blends",
                  "₦700",
                ],
                [
                  "Trousers / Jeans",
                  "Everyday wear items",
                  "₦600",
                ],
                [
                  "Native Wear (Full Set)",
                  "Agbada, Kaftan or Senator suits",
                  "₦1000",
                ],
                [
                  "Bed Sheets (King Size)",
                  "Full set including pillowcases",
                  "₦1,500",
                ],
              ].map((item, index) => (
                <tr
                  key={index}
                  className="border-t border-gray-100"
                >
                  <td className="p-5">{item[0]}</td>
                  <td className="p-5 text-gray-600">{item[1]}</td>
                  <td className="p-5 text-right text-[#082567] font-medium">
                    {item[2]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="bg-[#062F87] py-20 mt-10">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-8">
              Delivery Options
            </h2>

            <div className="space-y-5">
              <div className="bg-white/10 border border-white/20 rounded-2xl p-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-white text-xl font-semibold">
                    Standard Delivery
                  </h3>

                  <span className="text-white font-bold">Free</span>
                </div>

                <p className="text-blue-100 mt-3">
                  48–72 hour turnaround. Reliable and perfect for weekly
                  rotation.
                </p>
              </div>

              <div className="bg-[#FF956A] rounded-2xl p-6">
                <div className="flex justify-between">
                  <h3 className="text-white text-xl font-semibold">
                    Same Day Express
                  </h3>

                  <span className="text-white font-bold">
                    +50% Surcharge
                  </span>
                </div>

                <p className="text-white/90 mt-3">
                  Ready by 8PM for orders dropped before 10AM.
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <Image
              src="/Mercedes Sprinter is Best Choice for Those Hho are Looking for a Spacious Van.jpg"
              alt="Delivery Van"
              width={700}
              height={500}
              className="w-full h-[350px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Estimate */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-[#082567]">
              Quick Estimate
            </h2>

            <p className="text-gray-500 mt-2">
              Select your items to see a real-time estimate.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mt-8">
              <select className="border rounded-xl p-3">
                <option>Laundry</option>
              </select>

              <select className="border rounded-xl p-3">
                <option>Shirts (Wash & Fold)</option>
              </select>

              <input
                type="number"
                defaultValue={1}
                className="border rounded-xl p-3"
              />

              <button className="bg-[#0B43A8] text-white rounded-xl flex items-center justify-center gap-2">
                <Plus size={18} />
                Add to List
              </button>
            </div>

            <div className="border-t mt-8 pt-8 text-center text-gray-400 italic">
              No items added yet
            </div>
          </div>

          <div className="bg-[#DCE8FC] rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <h4 className="uppercase tracking-widest text-sm text-[#082567]">
                Order Summary
              </h4>

              <div className="mt-8 space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₦0.00</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>Free</span>
                </div>

                <div className="flex justify-between text-3xl font-bold text-[#082567] pt-5">
                  <span>Est. Total</span>
                  <span>₦0.00</span>
                </div>
              </div>
            </div>

            <button className="bg-red-600 text-white py-4 rounded-xl mt-10">
              Schedule Pickup
            </button>
          </div>
        </div>
      </section>

      {/* Commercial */}
      <section className="bg-[#EAF1FB] py-24">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block bg-sky-100 text-sky-700 text-xs px-4 py-2 rounded-full">
              B2B SERVICES
            </span>

            <h2 className="text-4xl font-bold text-[#082567] mt-6">
              Commercial Solutions for Hotels & Businesses
            </h2>

            <p className="mt-5 text-gray-600">
              We provide high-capacity laundry and dry cleaning services for
              hospitality, healthcare and corporate clients.
            </p>

            <div className="space-y-4 mt-8">
              <div className="flex gap-3">
                <CheckCircle className="text-blue-700" />
                <span>Daily scheduled logistics & pickups</span>
              </div>

              <div className="flex gap-3">
                <CheckCircle className="text-blue-700" />
                <span>Bulk linen and uniform processing</span>
              </div>

              <div className="flex gap-3">
                <CheckCircle className="text-blue-700" />
                <span>Advanced anti-microbial sanitation cycles</span>
              </div>
            </div>

            <button className="mt-8 bg-[#082567] text-white px-8 py-4 rounded-xl">
              Inquire for Business
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Image
              src="/New Trends_ How the Lg Washer Dryer Combo is Redefining Laundry.jpg"
              alt="Industrial Laundry"
              width={400}
              height={400}
              className="rounded-2xl h-72 object-cover"
            />

            <Image
              src="/download.jpg"
              alt="Folded Towels"
              width={400}
              height={400}
              className="rounded-2xl h-72 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
   <Footer/>
    </main>
  );
}