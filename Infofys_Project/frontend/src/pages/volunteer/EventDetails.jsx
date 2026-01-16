import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";



import { getPublicEventAnalytics } from "../../api/eventApi";
import { getEventDailyTrend } from "../../api/eventApi";
import { BarChart3 } from "lucide-react";
import { lazy, Suspense } from "react";
import { PieChart, TrendingUp, Activity } from "lucide-react";

import { Loader2 } from "lucide-react";




const EventCapacityChart = lazy(() =>
  import("../../components/vol/EventCapacityChart")
);
const EventMetrics = lazy(() =>
  import("../../components/vol/EventMetrics")
);
const EventTrendChart = lazy(() =>
  import("../../components/vol/EventTrendChart")
);



import {
  getEventDetails,
  registerEvent,
  unregisterEvent,
  getMyRegisteredEvents
} from "../../api/eventApi";

import { toast } from "react-toastify";
import api from "../../api/axios";

import {
  Calendar,
  MapPin,
  Users,
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  Star
} from "lucide-react";

const EventDetails = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const [actionLoading, setActionLoading] = useState(false);


  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [isRegistered, setIsRegistered] = useState(false);
  const [checkingReg, setCheckingReg] = useState(true);

  const [analytics, setAnalytics] = useState(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(true);


  const [trend, setTrend] = useState([]);
  const [loadingTrend, setLoadingTrend] = useState(true);


const [showCapacity, setShowCapacity] = useState(false);
const [showMetrics, setShowMetrics] = useState(false);
const [showTrend, setShowTrend] = useState(false);








  /* ---------------- LOAD EVENT ---------------- */
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getEventDetails(eventId);
        setEvent(data);
      } catch {
        toast.error("Failed to load event details");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [eventId]);

useEffect(() => {
  const loadAnalytics = async () => {
    try {
      const data = await getPublicEventAnalytics(eventId);
      setAnalytics(data);
    } catch {
      toast.error("Failed to load analytics");
    } finally {
      setLoadingAnalytics(false);
    }
  };

  loadAnalytics();
}, [eventId]);
useEffect(() => {
  const loadTrend = async () => {
    try {
      const data = await getEventDailyTrend(eventId);
      setTrend(data);
    } catch {
      toast.error("Failed to load trend data");
    } finally {
      setLoadingTrend(false);
    }
  };

  loadTrend();
}, [eventId]);




 useEffect(() => {
    const checkRegistration = async () => {
      try {
        const res = await getMyRegisteredEvents();
        const found = res.data.some(
          (e) => e.eventId === Number(eventId)
        );
        setIsRegistered(found);
      } catch {
        setIsRegistered(false);
      } finally {
        setCheckingReg(false);
      }
    };

    checkRegistration();
  }, [eventId]);

  /* --------- SYNC EXISTING AVG RATING ---------- */
  useEffect(() => {
    if (event?.rating) {
      setRating(Math.round(event.rating));
      setSubmitted(true);
    }
  }, [event]);

  /* ---------------- SUBMIT FEEDBACK ---------------- */
  const submitFeedback = async () => {
    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    try {
      setSubmitting(true);

      await api.post("/event/feedback", {
        eventId: event.eventId,
        rating
      });

      toast.success("Feedback submitted");
      setSubmitted(true);

      // keep UI consistent (do NOT fake average)
      setEvent((prev) => ({
        ...prev,
        rating: prev.rating ?? rating
      }));
    } catch (err) {
      toast.error(err.response?.data || "Feedback failed");
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------- LOADING ---------------- */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin size-6 border-3 border-current border-t-transparent text-orange-600 rounded-full" />
      </div>
    );
  }

  if (!event) return null;

  /* ---------------- STATUS ---------------- */
  const now = new Date();
  const start = new Date(event.startDate);
  const end = new Date(event.endDate);

  const isUpcoming = start > now;
  const isOngoing = start <= now && end >= now;
  const isCompleted = end < now;

  return (
    <div className="min-h-screen bg-gray-50 ">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* BACK */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        {/* CARD */}
        <div className="relative bg-white rounded-3xl p-8 shadow-xl overflow-hidden bg-white/70 backdrop-blur-xl border border-white/40
                                                                                                    rounded-3xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.12)] ">
          {/* GLOW STRIP */}
          <div
            className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
              isCompleted
                ? "from-gray-400 to-gray-600"
                : isOngoing
                ? "from-orange-400 to-yellow-400"
                : "from-blue-400 to-cyan-400"
            }`}
          />

          {/* TITLE */}
          <h1 className="text-3xl font-bold mb-2">{event.Name}</h1>

          {/* AVERAGE RATING */}
          <div className="flex items-center gap-2 mb-4">
            {event.rating ? (
              <>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i <= Math.round(event.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600 font-medium">
                  {event.rating.toFixed(1)} / 5
                </span>
              </>
            ) : (
              <span className="text-sm text-gray-400 italic">
                Not rated yet
              </span>
            )}
          </div>

          {/* STATUS */}
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-6 animate-pulse ${
              isUpcoming
                ? "bg-blue-100 text-blue-700 "
                : isOngoing
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {isUpcoming && "Upcoming"}
            {isOngoing && "Ongoing"}
            {isCompleted && "Completed"}
          </span>

{isUpcoming && (
  <div className="flex items-center gap-3 mb-6">
    {event.registrationAllowed ? (
      <div className="flex items-center gap-2 text-green-600 font-semibold">
        <CheckCircle
          className="w-6 h-6 animate-[pulse_1.6s_ease-in-out_infinite]
"
        />
        Registration Open
      </div>
    ) : (
      <div className="flex items-center gap-2 text-red-600 font-semibold">
        <XCircle
          className="w-6 h-6 animate-[pulse_1.6s_ease-in-out_infinite]
"
        />
        Registration Closed
      </div>
    )}
  </div>
)}

          {/* META */}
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


          {/* DESCRIPTION */}
          <div className="bg-gray-50 rounded-xl p-5 mb-6">
            <h3 className="font-semibold mb-2">About this event</h3>
            <p className="text-gray-700 leading-relaxed">
              {event.Description}
            </p>
          </div>

          {/* 📊 EVENT ANALYTICS */}


        {analytics && (
          <div className="my-10 space-y-6">

            {/* 🔘 ANALYTICS TOOLBAR */}
            <div className="flex gap-6 items-center text-indigo-600 font-semibold">

              <button
                onClick={() => setShowCapacity(v => !v)}
                className="flex flex-col items-center gap-1 hover:scale-110 transition"
              >
                <PieChart className="w-6 h-6" />
                <span className="text-xs">Capacity</span>
              </button>

              <button
                onClick={() => setShowMetrics(v => !v)}
                className="flex flex-col items-center gap-1 hover:scale-110 transition"
              >
                <Activity className="w-6 h-6" />
                <span className="text-xs">Metrics</span>
              </button>

              <button
                onClick={() => setShowTrend(v => !v)}
                className="flex flex-col items-center gap-1 hover:scale-110 transition"
              >
                <TrendingUp className="w-6 h-6" />
                <span className="text-xs">Trend</span>
              </button>

            </div>

                {/* 📊 CHARTS */}
                <Suspense
                  fallback={
                    <div className="text-center text-gray-400 py-10">
                      Loading chart…
                    </div>
                  }
                >

                  <div className="space-y-8 mt-6">

                    {showCapacity && (
                      <EventCapacityChart
                        registered={analytics.registered}
                        remaining={analytics.remaining}
                        total={analytics.registered + analytics.remaining}
                      />
                    )}

                    {showMetrics && (
                      <EventMetrics
                        registered={analytics.registered}
                        checkedIn={analytics.checkedIn}
                        remaining={analytics.remaining}
                      />
                    )}

                    {showTrend && !loadingTrend && (
                      <EventTrendChart trend={trend} />
                    )}

                  </div>

                </Suspense>
              </div>
            )}









          {/* ⭐ FEEDBACK */}
          {isCompleted && (
            <div className="mt-8 mb-4 bg-white/70 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow">
              <h3 className="text-lg font-semibold mb-4">
                Rate your experience
              </h3>

              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <button
                    key={i}
                    disabled={submitted}
                    onClick={() => setRating(i)}
                    onMouseEnter={() => !submitted && setRating(i)}
                    className="group"
                  >
                    <Star
                      className={`w-8 h-8 transition-all duration-200 ${
                        i <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      } ${
                        submitted
                          ? "cursor-default"
                          : "group-hover:scale-125 group-hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.9)]"
                      }`}
                    />
                  </button>
                ))}
              </div>

              {!submitted ? (
                <button
                  onClick={submitFeedback}
                  disabled={submitting}
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-700 hover:to-indigo-700 transition disabled:opacity-60"
                >
                  Submit Feedback
                </button>
              ) : (
                <p className="flex items-center gap-2 text-green-600 font-medium">
                  <CheckCircle className="w-5 h-5" />
                  Feedback submitted
                </p>
              )}
            </div>
          )}

          {/* ACTION */}
         {/* ACTION */}
         {checkingReg ? (
           <button
             disabled
             className="w-full py-3 rounded-xl bg-gray-100 text-gray-400 font-semibold"
           >
             Checking registration...
           </button>
         ) : isCompleted ? (
           <button
             disabled
             className="w-full py-3 rounded-xl bg-gray-200 text-gray-500 font-semibold"
           >
             Completed
           </button>
         ) : isOngoing ? (
           <button
             disabled
             className="w-full py-3 rounded-xl bg-yellow-100 text-yellow-700 font-semibold flex items-center justify-center gap-2"
           >
             <Clock className="w-5 h-5" />
             Event is Ongoing
           </button>
         ) : isRegistered ? (
          <button
            disabled={actionLoading}
            onClick={async () => {
              try {
                setActionLoading(true);
                await unregisterEvent(event.eventId);
                toast.success("Unregistered successfully");
                setIsRegistered(false);
              } catch {
                toast.error("Unregister failed");
              } finally {
                setActionLoading(false);
              }
            }}
            className="
              w-full py-3 rounded-xl
              border border-red-400
              text-red-600 font-semibold
              hover:bg-red-50
              transition
              disabled:opacity-70
            "
          >
            {actionLoading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Unregistering…
              </span>
            ) : (
              "Unregister from Event"
            )}
          </button>

         ) : !event.registrationAllowed ? (
           <button
             disabled
             className="w-full py-3 rounded-xl bg-gray-200 text-gray-500 font-semibold"
           >
             Registration Closed
           </button>
         ) : (
          <button
            disabled={actionLoading}
            onClick={async () => {
              try {
                setActionLoading(true);
                await registerEvent(event.eventId);
                toast.success("Registered successfully");
                setIsRegistered(true);
              } catch {
                toast.error("Registration failed");
              } finally {
                setActionLoading(false);
              }
            }}
            className="
              w-full py-3 rounded-xl
              bg-gradient-to-r from-green-600 to-emerald-600
              text-white font-semibold
              hover:from-green-700 hover:to-emerald-700
              transition
              disabled:opacity-70
            "
          >
            {actionLoading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Registering…
              </span>
            ) : (
              "Register for this Event"
            )}
          </button>

         )}

        </div>
      </div>
    </div>
  );
};

export default EventDetails;
