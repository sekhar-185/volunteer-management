const CTASection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-blue-500 to-green-500 text-white text-center py-16 px-6">

        <h2 className="text-4xl font-bold mb-4">
          Ready to Make a Difference?
        </h2>

        <p className="text-lg opacity-90 mb-8">
          Join our community of volunteers and organizers. Start creating
          positive change in your community today.
        </p>

        <div className="flex justify-center gap-4">
          <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold transition">
            Create Free Account
          </button>

          <button className="border border-white/40 hover:bg-white/10 px-6 py-3 rounded-lg transition">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
};

export default CTASection;
