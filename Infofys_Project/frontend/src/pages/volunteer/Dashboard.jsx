import { useEffect, useState } from "react";
import Navbar from "../../components/common/Navbar";
import VolunteerStats from "../../components/vol/VolunteerStats";
import VolunteerTabs from "../../components/vol/VolunteerTabs";
import VolunteerEventCard from "../../components/vol/VolunteerEventCard";
import EmptyState from "../../components/vol/EmptyState";

import Footer from "../../components/common/Footer";
import {
  getUpcomingEvents,
  getOngoingEvents,
  getCompletedEvents,
  getMyRegisteredEvents,
} from "../../api/eventApi";

const VolunteerDashboard = () => {
  const [activeTab, setActiveTab] = useState("UPCOMING");
  const [events, setEvents] = useState([]);
  const [myMap, setMyMap] = useState({});
  const [loading, setLoading] = useState(true);

  // 🔥 Load My Registrations (SOURCE OF TRUTH)
  const loadMyEvents = async () => {
    const res = await getMyRegisteredEvents();
    const map = {};

    res.data.forEach((e) => {
      map[e.eventId] = {
        registered: true,
        checkIn: e.checkIn,
        rating: e.rating,
      };
    });

    setMyMap(map);
    return res.data;
  };

  const loadEvents = async () => {
    setLoading(true);
    try {
      let data = [];

      if (activeTab === "UPCOMING") {
        data = (await getUpcomingEvents()).data;
      }
      if (activeTab === "ONGOING") {
        data = (await getOngoingEvents()).data;
      }
      if (activeTab === "COMPLETED") {
        data = (await getCompletedEvents()).data;
      }
      if (activeTab === "MY") {
        data = await loadMyEvents();
      }

      setEvents(data || []);
    } catch {
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyEvents().then(loadEvents);
  }, [activeTab]);

  const refresh = async () => {
    await loadMyEvents();
    loadEvents();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-2">Discover Events ✨</h1>
        <p className="text-gray-600 mb-8">
          Volunteer, contribute, and make impact.
        </p>

        <VolunteerStats />

        <VolunteerTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {loading ? (
          <div className="flex justify-center mt-16">
            <div className="animate-spin size-6 border-3 border-current border-t-transparent text-orange-600 rounded-full" />
          </div>
        ) : events.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {events.map((e) => {
              const meta = myMap[e.eventId] || {};
              return (
                <VolunteerEventCard
                  key={e.eventId}
                  event={e}
                  isRegistered={meta.registered}
                  isCheckedIn={meta.checkIn}
                  existingRating={meta.rating}
                  refresh={refresh}
                />
              );
            })}
          </div>
        )}
      </div>
      <Footer/>
    </div>
  );
};

export default VolunteerDashboard;
