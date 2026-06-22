export default function Process() {
  return (
    <section className="bg-blue-900 text-white py-24">

      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold">
          Simple 3-Step Process
        </h2>

        <div className="grid md:grid-cols-3 mt-16 gap-10">

          <div>
            <div className="w-20 h-20 bg-white text-blue-900 rounded-full mx-auto flex items-center justify-center">
              1
            </div>
            <h3 className="mt-4 font-semibold">
              Schedule
            </h3>
          </div>

          <div>
            <div className="w-20 h-20 bg-cyan-500 rounded-full mx-auto flex items-center justify-center">
              2
            </div>
            <h3 className="mt-4 font-semibold">
              We Clean
            </h3>
          </div>

          <div>
            <div className="w-20 h-20 bg-white text-blue-900 rounded-full mx-auto flex items-center justify-center">
              3
            </div>
            <h3 className="mt-4 font-semibold">
              We Deliver
            </h3>
          </div>

        </div>
      </div>
    </section>
  );
}