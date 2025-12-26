import { toast } from "react-toastify";
import { registerEvent, unregisterEvent } from "../../api/eventApi";
import EventFeedback from "./EventFeedback";

import {
  Plus, Calendar, Users, MapPin, Clock, LogOut,
  ChevronRight, TrendingUp, CheckCircle2, AlertCircle,
  Heart, Edit, Trash2, UserCheck
} from 'lucide-react';

const VolunteerEventCard = ({ event, isRegistered, refresh }) => {
  const isCompleted = new Date(event.endDate) < new Date();

  const handleRegister = async () => {
    try {
      await registerEvent(event.eventId);
      toast.success("Registered successfully");
      refresh();
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    }
  };

  const handleUnregister = async () => {
    try {
      await unregisterEvent(event.eventId);
      toast.success("Unregistered successfully");
      refresh();
    } catch (err) {
      toast.error(err.response?.data || "Unregister failed");
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow flex flex-col justify-between">
      {/* EVENT INFO */}
      <div>
        <h3 className="text-lg font-bold mb-4">{event.Name}</h3>
        <p className="text-sm text-gray-500 mb-2">
          {event.Description}
        </p>

        <div className="text-sm text-gray-500 space-y-1">
          <p className="flex gap-2 items-center mb-2"><MapPin className="h-5 w-5 text-red-500"/> {event.City}</p>
          <p className="flex gap-2 items-center mb-2"><Calendar className="h-5 w-5 text-blue-500"/> {event.startDate} → {event.endDate}</p>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="mt-4">
        {isCompleted ? (
          <button
            disabled
            className="w-full py-2 rounded-lg bg-gray-200 text-gray-500"
          >
            Completed
          </button>
        ) : isRegistered ? (
          <button
            onClick={handleUnregister}
            className="w-full py-2 rounded-lg border border-red-400 text-red-600 hover:bg-red-50"
          >
            Unregister
          </button>
        ) : (
          <button
            onClick={handleRegister}
            className="w-full py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
          >
            Register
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
