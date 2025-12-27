import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import EditEventModal from "./EditEventModal";
import ViewRegistrationsModal from "./ViewRegistrationsModal";
import { deleteEvent, getRegistrations, getParticipants } from "../../api/eventApi";
import { getEventStatus } from "../../utils/eventStatus";
import { useNavigate } from "react-router-dom";
import { Users,Eye, Edit, Trash2,
FileText, Calendar, MapPin, CheckCircle
  } from "lucide-react";


const EventItem = ({ event, onUpdated }) => {
  const [editOpen, setEditOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [registeredCount, setRegisteredCount] = useState(0);
  const [checkedInCount, setCheckedInCount] = useState(0);
  const navigate = useNavigate();


  const status = getEventStatus(event);
  const isEditable = status === "UPCOMING";

  const loadCounts = async () => {
    try {
      const regRes = await getRegistrations(event.eventId);
      const partRes = await getParticipants(event.eventId);

      setRegisteredCount(regRes.totalRegistrations || 0);
      setCheckedInCount(partRes.totalParticipants || 0);
    } catch (err) {
      console.error("Failed to load counts");
    }
  };

  useEffect(() => {
    loadCounts();
  }, []);

  const handleDelete = async () => {
    if (!window.confirm("Delete this event?")) return;

    try {
      setDeleting(true);
      await deleteEvent(event.eventId);
      toast.success("Event deleted");
      onUpdated();
    } catch (err) {
      toast.error(err.response?.data || "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl p-6 shadow flex justify-between items-center relative
                                                                                                   rounded-2xl
                                                                                                   p-6
                                                                                                   shadow-[0_10px_30px_rgba(0,0,0,0.06)]
                                                                                                   hover:shadow-[0_20px_40px_rgba(0,0,0,0.10)]
                                                                                                   hover:shadow-xl
                                                                                                   transition-all
                                                                                                   duration-300
                                                                                                   hover:-translate-y-1
                                                                                                   border
                                                                                                   border-gray-100">
        <div >
        {/*glowing Strip*/}
       {/* <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl
                        bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500" />

          */}
          {/* STATUS GLOW STRIP */}
          <div
            className={`
              absolute inset-x-0 top-0 h-1 rounded-t-2xl
              bg-gradient-to-r
              ${
                status === "UPCOMING"
                  ? "from-blue-500 via-sky-400 to-cyan-400"
                  : status === "ONGOING"
                  ? "from-green-500 via-emerald-400 to-lime-400"
                  : "from-gray-400 via-slate-400 to-gray-500"
              }
              shadow-[0_0_16px_rgba(59,130,246,0.6)]
            `}
          />

          {/* AMBIENT GLOW */}
         {/* <div
            className={`
              absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl pointer-events-none
              ${
                status === "UPCOMING"
                  ? "bg-blue-400/20"
                  : status === "ONGOING"
                  ? "bg-green-400/20"
                  : "bg-gray-400/20"
              }
            `}
          />*/}

          <h3 className="flex flex-row gap-x-4 text-lg font-semibold"><FileText className="w-5 h-5 text-blue-500 mb-6" /> {event.eventName}</h3>
           <p className="text-sm text-gray-500 flex flex-row gap-4 mb-3">  {event.description}</p>
          <p className="text-sm text-gray-800 flex flex-row gap-4 mb-3"> <MapPin className="w-5 h-5 text-red-500 " /> {event.address}</p>
          <p className="text-sm text-gray-800 flex flex-row gap-4 mb-3">  <Calendar className="w-5 h-5 text-green-500" /> {event.eventStartDate}-{event.eventEndDate}</p>

          {/* STATUS BADGE */}
          <div
            className={`inline-block mt-2 px-3 py-1 text-xs rounded-full font-semibold  absolute top-5 right-5
              ${
                status === "UPCOMING"
                  ? "bg-blue-100 text-blue-700"
                  : status === "ONGOING"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-200 text-gray-600"
              }`}
          >
            {status}
          </div>

          <div className="flex gap-4 mt-3 text-sm">
            <span className="flex flex-col gap-2"> <Users size={40} className="h-5 w-5 "/> Registered: {registeredCount}</span>
            <span className="text-green-600 flex flex-col gap-2">
                 <CheckCircle className="w-5 h-5" /> Checked-in: {checkedInCount}
            </span>
          </div>
        </div>

        <div className="flex gap-4 items-center">
        {/* PARTICIPANTS PAGE */}
     <button
       onClick={() => navigate(`/organizer/events/${event.eventId}/participants`)}
       className="flex flex-col items-center gap-1 text-green-600 hover:scale-110"
       title="View Participants"
     >
       <Users className="w-5 h-5" />
       <span className="text-sm">Participants</span>
     </button>

          {/* VIEW */}
          <button
            onClick={() => setViewOpen(true)}
            className="text-indigo-600 hover:scale-110 flex flex-col items-center"
            title="View Registrations"
          >
            <Eye className="w-5 h-5 text-indigo-600 cursor-pointer hover:scale-110" />
            View
          </button>

          {/* EDIT */}
          <button
            onClick={() => setEditOpen(true)}
            disabled={!isEditable}
            title={
              isEditable
                ? "Edit Event"
                : "Cannot edit ongoing/completed event"
            }
            className={`${
              isEditable
                ? "text-blue-600 hover:scale-110"
                : "text-gray-400 cursor-not-allowed"
            }`}
          >
          <Edit className="w-5 h-5 text-green-500 cursor-pointer hover:scale-110" />
          Edit
          </button>

          {/* DELETE */}
          <button
            onClick={handleDelete}
            disabled={!isEditable || deleting}
            title={
              isEditable
                ? "Delete Event"
                : "Cannot delete ongoing/completed event"
            }
            className={`${
              isEditable
                ? "text-red-600 hover:scale-110"
                : "text-gray-400 cursor-not-allowed"
            } flex flex-col`}
          >
             <Trash2 className="w-5 h-5 text-red-500 cursor-pointer hover:scale-110" />
             delete
          </button>
        </div>
      </div>

      {editOpen && (
        <EditEventModal
          event={event}
          onClose={() => setEditOpen(false)}
          onUpdated={() => {
            loadCounts();
            onUpdated();
          }}
        />
      )}

      {viewOpen && (
        <ViewRegistrationsModal
          eventId={event.eventId}
          onClose={() => {
            setViewOpen(false);
            loadCounts();
          }}
        />
      )}
    </>
  );
};

export default EventItem;
