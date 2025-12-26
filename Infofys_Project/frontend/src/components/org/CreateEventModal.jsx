import { useState } from "react";
import { toast } from "react-toastify";
import { createEvent } from "../../api/eventApi";

const CreateEventModal = ({ onClose, onCreated }) => {
  const [form, setForm] = useState({
    eventName: "",
    description: "",
    address: "",
    city: "",
    eventStartDate: "",
    eventEndDate: "",
    maxAllowedRegistrations: "",
    registrationAllowed: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async () => {
    try {
      await createEvent({
        ...form,
        maxAllowedRegistrations: Number(form.maxAllowedRegistrations),
      });

      toast.success("Event created successfully");
      onCreated();
      onClose();
    } catch (err) {
      toast.error(err.response?.data || "Event creation failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[520px] rounded-2xl p-6 shadow-xl">

        <h2 className="text-xl font-semibold mb-4 ">Create New Event</h2>

        <input
          name="eventName"
          placeholder="Event Title"
          className="w-full border p-3 rounded-lg mb-3 focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description (optional)"
          className="w-full border p-3 rounded-lg mb-3 focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          onChange={handleChange}
        />

        <input
          name="address"
          placeholder="Address"
          className="w-full border p-3 rounded-lg mb-3 focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          onChange={handleChange}
        />

        <input
          name="city"
          placeholder="City"
          className="w-full border p-3 rounded-lg mb-3 focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          onChange={handleChange}
        />

        <div className="grid grid-cols-2 gap-3 mb-3">
          <input
            type="date"
            name="eventStartDate"
            className="border p-3 rounded-lg focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
            onChange={handleChange}
          />
          <input
            type="date"
            name="eventEndDate"
            className="border p-3 rounded-lg focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
            onChange={handleChange}
          />
        </div>

        <input
          type="number"
          name="maxAllowedRegistrations"
          placeholder="Max Volunteers"
          className="w-full border p-3 rounded-lg mb-3 focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          onChange={handleChange}
        />

        {/* ✅ REGISTRATION TOGGLE */}
        <label className="flex items-center gap-3 mb-6">
          <input
            type="checkbox"
            name="registrationAllowed"
            checked={form.registrationAllowed}
            onChange={handleChange}
          />
          Allow volunteer registration
        </label>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-orange-500 text-white active:bg-orange-700 hover:scale-110 "
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-600 text-white rounded-lg active:bg-green-800 hover:scale-110"
          >
            Create Event
          </button>
        </div>

      </div>
    </div>
  );
};

export default CreateEventModal;
