import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import EditEventModal from "./EditEventModal";
import ViewRegistrationsModal from "./ViewRegistrationsModal";
import { deleteEvent, getRegistrations, getParticipants } from "../../api/eventApi";
import { getEventStatus } from "../../utils/eventStatus";

const EventItem = ({ event, onUpdated }) => {
  const [editOpen, setEditOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [registeredCount, setRegisteredCount] = useState(0);
  const [checkedInCount, setCheckedInCount] = useState(0);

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
      <div className="bg-white rounded-2xl p-6 shadow flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">{event.eventName}</h3>
          <p className="text-sm text-gray-500">📍 {event.address}</p>

          {/* STATUS BADGE */}
          <span
            className={`inline-block mt-2 px-3 py-1 text-xs rounded-full font-semibold
              ${
                status === "UPCOMING"
                  ? "bg-blue-100 text-blue-700"
                  : status === "ONGOING"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-200 text-gray-600"
              }`}
          >
            {status}
          </span>

          <div className="flex gap-4 mt-3 text-sm">
            <span>👥 Registered: {registeredCount}</span>
            <span className="text-green-600">
              ✔ Checked-in: {checkedInCount}
            </span>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          {/* VIEW */}
          <button
            onClick={() => setViewOpen(true)}
            className="text-indigo-600 hover:scale-110"
            title="View Registrations"
          >
            👁️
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
            ✏️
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
            }`}
          >
            🗑️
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
