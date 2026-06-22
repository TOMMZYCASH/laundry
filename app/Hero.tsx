import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">

        <div>
          <span className="text-sm bg-blue-100 text-blue-900 px-4 py-2 rounded-full">
            Premium Care For Your Wardrobe
          </span>

          <h1 className="text-5xl font-bold mt-6 leading-tight">
            Professional Laundry &
            <span className="text-blue-700"> Dry Cleaning </span>
            Delivered To Your Door
          </h1>

          <p className="text-gray-600 mt-6">
            We wash, dry clean, iron and deliver fresh clothes
            directly to your doorstep.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-red-600 text-white px-6 py-3 rounded-lg">
              Book Pickup
            </button>

            <button className="border px-6 py-3 rounded-lg">
              Call Now
            </button>
          </div>
        </div>

        <div>
          <Image
            src="/tommmy py.jpg"
            alt="Laundry"
            width={700}
            height={500}
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}