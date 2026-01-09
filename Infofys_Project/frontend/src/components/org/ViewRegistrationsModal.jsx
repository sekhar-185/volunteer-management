import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  getRegistrations,
  getParticipants,
  checkInVolunteer,
} from "../../api/eventApi";


import { CheckCircle
  } from "lucide-react";
const ViewRegistrationsModal = ({ eventId, onClose, eventStatus }) => {
  const [volunteers, setVolunteers] = useState([]);
  const [checkedIn, setCheckedIn] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRegistrations = async () => {
    try {
      setLoading(true);

      const regRes = await getRegistrations(eventId);
      const partRes = await getParticipants(eventId);

      setVolunteers(regRes.Volunteers || []);
      setCheckedIn(partRes.Volunteers || []);
    } catch (err) {
      toast.error("Failed to load registrations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRegistrations();
  }, []);

  const handleCheckIn = async (emailId) => {
    try {
      await checkInVolunteer({
        eventId,
        emailId,
      });

      toast.success("Volunteer checked-in");
      loadRegistrations(); // refresh lists
    } catch (err) {
      toast.error(err.response?.data || "Check-in failed");
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">

      {/* BACKDROP */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/10 via-black/20 to-emerald-900/10 backdrop-blur-sm" />

      {/* GLASS MODAL */}
      <div
        className="
          relative w-[520px] p-6
          rounded-2xl
          bg-white/70 backdrop-blur-xl
          border border-white/30
          shadow-[0_20px_50px_rgba(0,0,0,0.25)]
          overflow-hidden
          animate-scaleIn
        "
      >

        {/* TOP GLOW STRIP */}
        <div
          className="absolute inset-x-0 top-0 h-1
                     bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400
                     shadow-[0_0_20px_rgba(56,189,248,0.9)]"
        />

        <h2 className="text-xl font-semibold mb-4">
          Registered Volunteers
        </h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : volunteers.length === 0 ? (
          <p className="text-center text-gray-500">
            No registrations yet
          </p>
        ) : (
          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {volunteers.map((email) => {
              const isCheckedIn = checkedIn.includes(email);

              return (
                <div
                  key={email}
                  className="flex justify-between items-center border border-indigo-600 p-3 rounded-lg"
                >



                  <span>{email}</span>

                 {isCheckedIn ? (
                   <span className="text-green-600 font-medium flex items-center gap-1">
                     <CheckCircle className='h-5 w-5'/> Checked-in
                   </span>
                 ) : eventStatus !== "ONGOING" ? (
                   <span className="text-gray-400 text-sm">
                     Check-in available only during event
                   </span>
                 ) : (
                   <button
                     onClick={() => handleCheckIn(email)}
                     className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700"
                   >
                     Check-in
                   </button>
                 )}

                </div>
              );
            })}
          </div>
        )}

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-white font-semibold bg-[linear-gradient(135deg,#ef4444,#f97316)] rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewRegistrationsModal;
