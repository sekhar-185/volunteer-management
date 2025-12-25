import { useState } from "react";
import EventItem from "./EventItem";
import CreateEventModal from "./CreateEventModal";
import Loader from "../home/Loader";

const EventList = ({ events, onRefresh }) => {
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <div className="mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">My Events</h2>

        <button
          onClick={() => setOpenCreate(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Create Event
        </button>
      </div>

      {events.length === 0 ? (
        <p className="text-gray-500">No events created yet.</p>
      ) : (
        <div className="grid gap-4">
          {events.map((e) => (
            <EventItem
              key={e.eventId}
              event={e}
              onUpdated={onRefresh}
            />
          ))}
        </div>
      )}

      {openCreate && (
        <CreateEventModal
          onClose={() => setOpenCreate(false)}
          onCreated={() => {
            onRefresh();
            setOpenCreate(false);
          }}
        />
      )}
    </div>
  );
};

export default EventList;
