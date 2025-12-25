import { useEffect, useState } from "react";
import { getUpcomingEvents } from "../../api/eventApi";

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getUpcomingEvents();
        setEvents(data);
      } catch (err) {
        console.error("Failed to load events", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <section className="py-24 text-center">
        <p className="text-gray-500">Loading upcoming events...</p>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold">Upcoming Volunteer Events</h2>
          <button className="border px-4 py-2 rounded-lg">
            View All →
          </button>
        </div>

        {events.length === 0 ? (
          <p className="text-gray-500">No upcoming events available.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {events.map((e) => (
              <div
                key={e.eventId}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <span className="text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                  Upcoming
                </span>

                <h3 className="font-semibold text-lg mt-4">{e.Name}</h3>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {e.Description}
                </p>

                <ul className="text-sm text-gray-600 space-y-2 mb-6">
                  <li>📅 {e.startDate}</li>
                  <li>📍 {e.Address}, {e.City}</li>
                  <li>👥 Volunteers Needed: {e.volunteersNeeded}</li>
                  {e.rating && (
                    <li>⭐ Rating: {e.rating.toFixed(1)}</li>
                  )}
                </ul>

                <div className="flex gap-3">
                  <button className="border px-4 py-2 rounded-lg flex-1">
                    View Details
                  </button>

                  <button
                    disabled={!e.registrationAllowed}
                    className={`flex-1 px-4 py-2 rounded-lg text-white
                      ${
                        e.registrationAllowed
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "bg-gray-400 cursor-not-allowed"
                      }`}
                  >
                    Register
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default UpcomingEvents;
