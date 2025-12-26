import { useState } from "react";
import EventItem from "./EventItem";
import CreateEventModal from "./CreateEventModal";
import Loader from "../home/Loader";
import { PlusCircle } from "lucide-react";


const EventList = ({ events, onRefresh }) => {
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <div className="mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">My Events</h2>

        <button
          onClick={() => setOpenCreate(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-3"
        >
          <PlusCircle className="w-8 h-8 text-white hover:scale-110 transition cursor-pointer" />
Create Event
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
