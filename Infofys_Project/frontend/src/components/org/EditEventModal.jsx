import { useState } from "react";
import { toast } from "react-toastify";
import { updateEvent } from "../../api/eventApi";

const EditEventModal = ({ event, onClose, onUpdated }) => {
  const [form, setForm] = useState({
    eventId: event.eventId,
    name: event.eventName,
    address: event.address,
    city: event.city,
    startDate: event.eventStartDate,
    endDate: event.eventEndDate,
    maximumAllowedRegistrations: event.maxAllowedRegistrations,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      await updateEvent(form);
      toast.success("Event updated successfully");
      onUpdated();
      onClose();
    } catch (err) {
      toast.error(err.response?.data || "Update failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-[480px] p-6 shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Edit Event</h2>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-3"
        />

        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-3"
        />

        <input
          name="city"
          value={form.city}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-3"
        />

        <div className="grid grid-cols-2 gap-3 mb-3">
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />
        </div>

        <input
          type="number"
          name="maximumAllowedRegistrations"
          value={form.maximumAllowedRegistrations}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-6"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="px-4 py-2 rounded-lg bg-green-600 text-white"
          >
            Update Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditEventModal;
