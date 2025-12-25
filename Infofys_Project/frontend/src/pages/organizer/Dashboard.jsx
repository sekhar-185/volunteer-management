import { useEffect, useState } from "react";
import Navbar from "../../components/common/Navbar";
import StatsCards from "../../components/org/StatsCards";
import EventList from "../../components/org/EventList";
import { getMyEvents } from "../../api/eventApi";
import Spinner from "../../components/common/Spinner";


const OrganizerDashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back! 👋
        </h1>

        {/* 🔥 NOW THESE UPDATE INSTANTLY */}
        <StatsCards
          totalEvents={events.length}
          upcoming={upcoming.length}
          ongoing={ongoing.length}
          completed={completed.length}
        />

        {loading ? (
          <div className="animate-spin inline-block size-6 border-3 border-current border-t-transparent text-orange-600 rounded-full" role="status" aria-label="loading"> <span className="sr-only">Loading...</span> </div>
        ) : (
          <EventList
            events={events}
            onRefresh={loadEvents}
          />
        )}
      </div>
    </div>
  );
};

export default OrganizerDashboard;
