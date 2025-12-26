import {  CheckCircle } from "lucide-react";
const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>
          <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            💙 Making a difference together
          </span>

          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            Connect. Volunteer. <br />
            <span className="text-green-600">Transform.</span>
          </h1>

          <p className="text-gray-600 text-lg mb-8 max-w-xl">
            Join thousands of volunteers and organizers creating meaningful
            impact in communities worldwide. Your next opportunity starts here.
          </p>

          <div className="flex gap-4 mb-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition">
              Get Started →
            </button>

            <button className="border border-gray-300 hover:border-gray-400 px-6 py-3 rounded-lg transition">
              Browse Events
            </button>
          </div>

          {/* STATS */}
          <div className="flex gap-10">
            <div>
              <h3 className="text-2xl font-bold">10K+</h3>
              <p className="text-gray-500 text-sm">Volunteers</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">500+</h3>
              <p className="text-gray-500 text-sm">Events</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">50K+</h3>
              <p className="text-gray-500 text-sm">Hours Given</p>
            </div>
          </div>
        </div>

        {/* RIGHT (Mock Card) */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            🛡 Trusted Platform
          </h3>

          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-gray-50 rounded-lg p-4 mb-3"
            >
              <div className="h-10 w-10 rounded-full bg-blue-200"></div>
              <div className="flex-1 mx-4 h-3 bg-gray-200 rounded"></div>
              <span className="text-green-600 font-bold"><CheckCircle className="w-5 h-5" /></span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
