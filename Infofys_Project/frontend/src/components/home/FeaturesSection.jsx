const features = [
  {
    title: "Easy Event Management",
    desc: "Create and manage volunteer events with intuitive tools and real-time updates.",
    icon: "📅",
  },
  {
    title: "Connect with Volunteers",
    desc: "Build a community of passionate individuals ready to make a difference.",
    icon: "🤝",
  },
  {
    title: "Track Participation",
    desc: "Monitor attendance, check-ins, and collect valuable feedback.",
    icon: "✅",
  },
  {
    title: "Build Reputation",
    desc: "Earn ratings and reviews to establish credibility in the community.",
    icon: "⭐",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">
          Everything You Need to Make an Impact
        </h2>

        <p className="text-gray-600 mb-16">
          Powerful tools for volunteers and organizers to connect and collaborate.
        </p>

        <div className="grid md:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="border rounded-xl p-8 hover:shadow-lg transition text-left bg-white/70
                                                                                                            backdrop-blur-xl
                                                                                                            border border-white/40
                                                                                                            shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                                                                                                            hover:shadow-[0_25px_60px_rgba(0,0,0,0.15)]
                                                                                                            transition-all duration-300
                                                                                                            hover:-translate-y-1"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
