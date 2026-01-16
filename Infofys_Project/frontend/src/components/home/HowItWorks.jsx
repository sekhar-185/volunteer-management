const HowItWorks = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">How It Works</h2>
        <p className="text-gray-600 mb-16">
          Choose your role and begin making an impact today.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Volunteer */}
          <div className="border rounded-xl p-8 text-left bg-white/70
                                                                                  backdrop-blur-xl
                                                                                  border border-white/40
                                                                                  shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                                                                                  hover:shadow-[0_25px_60px_rgba(0,0,0,0.15)]
                                                                                  transition-all duration-300
                                                                                  hover:-translate-y-1">
            <h3 className="text-xl font-semibold mb-6">👤 For Volunteers</h3>

            <ol className="space-y-4 mb-8 ">
              <li>1️⃣ Create Account</li>
              <li>2️⃣ Browse Events</li>
              <li>3️⃣ Register & Participate</li>
            </ol>

            <button className="bg-blue-600 text-white w-full py-3 rounded-lg">
              Join as Volunteer
            </button>
          </div>

          {/* Organizer */}
          <div className="border rounded-xl p-8 text-left bg-white/70
                                                                                  backdrop-blur-xl
                                                                                  border border-white/40
                                                                                  shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                                                                                  hover:shadow-[0_25px_60px_rgba(0,0,0,0.15)]
                                                                                  transition-all duration-300
                                                                                  hover:-translate-y-1">
            <h3 className="text-xl font-semibold mb-6">📅 For Organizers</h3>

            <ol className="space-y-4 mb-8">
              <li>1️⃣ Create Account</li>
              <li>2️⃣ Post Events</li>
              <li>3️⃣ Manage Volunteers</li>
            </ol>

            <button className="bg-green-600 text-white w-full py-3 rounded-lg">
              Join as Organizer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
