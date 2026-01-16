import { useEffect, useState } from "react";
import Navbar from "../../components/common/Navbar";
import VolunteerStats from "../../components/vol/VolunteerStats";
import VolunteerTabs from "../../components/vol/VolunteerTabs";
import VolunteerEventCard from "../../components/vol/VolunteerEventCard";
import EmptyState from "../../components/vol/EmptyState";

import Footer from "../../components/common/Footer";
import UpcomingEventsCarousel from "../../components/vol/UpcomingEventsCarousel";

import {
  getUpcomingEvents,
  getOngoingEvents,
  getCompletedEvents,
  getMyRegisteredEvents,
} from "../../api/eventApi";

import{Search} from 'lucide-react';


import VolunteerLayout from "../../components/layout/VolunteerLayout";
import VolunteerSidebar from "../../components/vol/VolunteerSidebar";


const VolunteerDashboard = () => {
  const [activeTab, setActiveTab] = useState("UPCOMING");
  const [events, setEvents] = useState([]);
  const [myMap, setMyMap] = useState({});
  const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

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
      console.log(data,"dashboard")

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

const today = new Date();

const upcomingEvents = events.filter(
  (e) => new Date(e.startDate) > today

);

   const filteredEvents = events.filter((e) =>
     e.Name?.toLowerCase().includes(search.toLowerCase())

   );
   const displayEvents =
     search.trim().length > 0 ? filteredEvents : events;

  const refresh = async () => {
    await loadMyEvents();
    loadEvents();
  };

  return (
   <VolunteerLayout
     sidebar={({ collapsed, setCollapsed }) => (
       <VolunteerSidebar
         activeTab={activeTab}
         setActiveTab={setActiveTab}
         collapsed={collapsed}
         setCollapsed={setCollapsed}
       />
     )}
   >


      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-2">Discover Events ✨</h1>
        <p className="text-gray-600 mb-8">
          Volunteer, contribute, and make impact.
        </p>

        <VolunteerStats />
       <UpcomingEventsCarousel events={upcomingEvents} />


        {/* TABS + SEARCH */}
             <div className="flex justify-between items-center mt-6">
               <VolunteerTabs
                 activeTab={activeTab}
                 setActiveTab={setActiveTab}
               />

               <div className="relative w-72">
                 <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                 <input
                   value={search}
                   onChange={(e) => setSearch(e.target.value)}
                   placeholder="Search events..."
                   className="w-full pl-10 pr-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-500 outline-none"
                 />
               </div>
             </div>

        {loading ? (
          <div className="flex justify-center mt-16">
            <div className="animate-spin size-6 border-3 border-current border-t-transparent text-orange-600 rounded-full" />
          </div>
       ) : displayEvents.length === 0 ? (
         <EmptyState />
       ) : (
         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
           {displayEvents.map((e) => {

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
    </VolunteerLayout>
  );
};

export default VolunteerDashboard;
