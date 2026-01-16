import { toast } from "react-toastify";
import { registerEvent, unregisterEvent } from "../../api/eventApi";
import EventFeedback from "./EventFeedback";

import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useState } from "react";


import {
  Plus, Calendar, Users, MapPin, Clock, LogOut,
  ChevronRight, TrendingUp, CheckCircle2, AlertCircle,
  Heart, Edit, Trash2, UserCheck
} from 'lucide-react';


const VolunteerEventCard = ({ event, isRegistered, refresh }) => {

const navigate = useNavigate();
const [loading, setLoading] = useState(false);


  const now = new Date();
  const start = new Date(event.startDate);
  const end = new Date(event.endDate);

  const isUpcoming = start > now;
  const isOngoing = start <= now && end >= now;
  const isCompleted = end < now;

  const handleRegister = async (e) => {
    e.stopPropagation();
    try {
      setLoading(true);
      await registerEvent(event.eventId);
      toast.success("Registered successfully");
      refresh();
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleUnregister = async (e) => {
    e.stopPropagation();
    try {
      setLoading(true);
      await unregisterEvent(event.eventId);
      toast.success("Unregistered successfully");
      refresh();
    } catch (err) {
      toast.error(err.response?.data || "Unregister failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div   onClick={() => navigate(`/volunteer/events/${event.eventId}`)}
     className="relative
                        rounded-2xl
                        p-6
                        flex flex-col justify-between
                        bg-white/70
                        backdrop-blur-xl
                        border border-white/40
                        shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                        hover:shadow-[0_25px_60px_rgba(0,0,0,0.15)]
                        transition-all duration-300
                        hover:-translate-y-1
                        overflow-hidden flex flex-col justify-between ">

                        {/* GLOWING STRIP */}
                        <div
                          className={`
                            absolute top-0 left-0 right-0 h-1
                            bg-gradient-to-r
                            ${
                              isCompleted
                                ? "from-gray-400 via-gray-500 to-gray-600"
                                : isRegistered
                                ? "from-green-400 via-emerald-400 to-lime-400"
                                : "from-blue-400 via-sky-400 to-cyan-400"
                            }
                            shadow-[0_0_20px_rgba(59,130,246,0.5)]
                          `}
                        />

                        <div
                          className="
                            absolute -top-24 -right-24
                            w-64 h-64 rounded-full
                            bg-gradient-to-br from-indigo-400/5 to-cyan-400/5
                            blur-3xl
                            pointer-events-none
                          "
                        />

      {/* EVENT INFO */}
       <h1 className="text-xl font-bold mb-2">{event.Name}</h1>
         <div className="grid sm:grid-cols-2 gap-5 text-gray-700 mb-6">


                {/* START DATE */}
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-blue-500 mt-1" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Start Date</p>
                    <p className="font-semibold">{event.startDate}</p>
                  </div>
                </div>

                {/* END DATE */}
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-orange-500 mt-1" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">End Date</p>
                    <p className="font-semibold">{event.endDate}</p>
                  </div>
                </div>

                {/* LOCATION */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-red-500 mt-1" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Location</p>
                    <p className="font-semibold">
                      {event.City}, {event.Address}
                    </p>
                  </div>
                </div>

                {/* VOLUNTEERS */}
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-green-500 mt-1" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Volunteers Needed</p>
                    <p className="font-semibold">{event.volunteersNeeded}</p>
                  </div>
                </div>

              </div>


      {/* ACTION BUTTONS */}
     <div className="mt-4">
       {isCompleted ? (
         <button
           disabled
           className="w-full py-2 rounded-lg bg-gray-200 text-gray-500 cursor-not-allowed"
         >
           Completed
         </button>
       ) : isOngoing ? (
         <button
           disabled
           className="
             w-full py-2 rounded-lg
             bg-yellow-100 text-yellow-700
             font-semibold cursor-not-allowed flex items-center justify-center gap-2
           "
         >
         <Clock className="w-4 h-4" />
           Ongoing
         </button>
       ) : isRegistered ? (
         <button
           onClick={handleUnregister}
           disabled={loading}
           className="
             w-full py-2 rounded-lg
             border border-red-400
             text-red-600 hover:bg-red-50
             disabled:opacity-70
           "
         >
           {loading ? (
             <span className="flex items-center justify-center gap-2">
               <Loader2 className="w-4 h-4 animate-spin" />
               Unregistering...
             </span>
           ) : (
             "Unregister"
           )}
         </button>

       ) : (
        <button
          onClick={handleRegister}
          disabled={loading}
          className="
            w-full py-2 rounded-lg
            bg-gradient-to-r from-green-600 to-emerald-600
            text-white font-semibold
            hover:from-green-700 hover:to-emerald-700
            transition
            disabled:opacity-70
          "
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Registering...
            </span>
          ) : (
            "Register"
          )}
        </button>

       )}
     </div>


      {/* ⭐ FEEDBACK SECTION */}
      {isCompleted && isRegistered && (
        <EventFeedback
          eventId={event.eventId}
          existingRating={event.rating}
          onSubmitted={(rating) => {
            event.rating = rating; // local update (no reload needed)
          }}
        />
      )}
    </div>
  );
};

export default VolunteerEventCard;
