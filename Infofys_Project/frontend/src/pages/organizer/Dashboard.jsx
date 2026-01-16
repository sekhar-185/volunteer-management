import { useEffect, useState } from "react";
import Navbar from "../../components/common/Navbar";
import StatsCards from "../../components/org/StatsCards";
import EventList from "../../components/org/EventList";
import { getMyEvents } from "../../api/eventApi";

const OrganizerDashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ NEW: tab state
  const [activeTab, setActiveTab] = useState("ALL");

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await getMyEvents();
      setEvents(data || []);
    } catch (err) {
      console.error("Failed to load events", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const today = new Date();

  const upcoming = events.filter(
    (e) => new Date(e.eventStartDate) > today
  );

  const ongoing = events.filter(
    (e) =>
      new Date(e.eventStartDate) <= today &&
      new Date(e.eventEndDate) >= today
  );

  const completed = events.filter(
    (e) => new Date(e.eventEndDate) < today
  );

  // ✅ FILTER EVENTS BASED ON TAB
  let filteredEvents = events;

  if (activeTab === "UPCOMING") filteredEvents = upcoming;
  if (activeTab === "ONGOING") filteredEvents = ongoing;
  if (activeTab === "COMPLETED") filteredEvents = completed;

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-50 via-slate-50 to-indigo-50">

      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back! 👋
        </h1>

        {/* 🔥 STATS */}
        <StatsCards
          totalEvents={events.length}
          upcoming={upcoming.length}
          ongoing={ongoing.length}
          completed={completed.length}
        />

        {/* ✅ TAB FILTER */}
        <div className="flex gap-6 mb-6 border-b">
          {["ALL", "UPCOMING", "ONGOING", "COMPLETED"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 font-semibold transition
                ${
                  activeTab === tab
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }
              `}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 🔄 EVENTS */}
        {loading ? (
          <div className="animate-spin inline-block size-6 border-3 border-current border-t-transparent text-orange-600 rounded-full" />
        ) : (
          <EventList
            events={filteredEvents}
            onRefresh={loadEvents}
          />
        )}
      </div>
    </div>
  );
};

export default OrganizerDashboard;
