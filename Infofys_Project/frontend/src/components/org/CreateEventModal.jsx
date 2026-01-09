import { useState } from "react";
import { toast } from "react-toastify";
import { createEvent } from "../../api/eventApi";

import { Users,Eye, Edit, Trash2,
FileText, Calendar, MapPin, CheckCircle,XCircle
  } from "lucide-react";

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
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* BACKDROP */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-black/40 to-emerald-900/30 backdrop-blur-sm" />

      {/* MODAL */}
      <div
        className="
          relative w-[540px] p-6 rounded-2xl
          bg-white/80 backdrop-blur-xl
          border border-white/30
          shadow-[0_20px_50px_rgba(0,0,0,0.25)]
        "
      >

        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-600" />
          Create New Event
        </h2>

        {/* EVENT NAME */}
        <div className="relative mb-3">
          <FileText className="absolute left-3 top-3.5 w-4 h-4 text-blue-500" />
          <input
            name="eventName"
            placeholder="Event Title"
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-lg border
                      focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600 "
          />
        </div>

        {/* DESCRIPTION */}
        <div className="relative mb-3">
          <Eye className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
          <textarea
            name="description"
            placeholder="Description (optional)"
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-lg border resize-none
                       focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        {/* ADDRESS */}
        <div className="relative mb-3">
          <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-red-500" />
          <input
            name="address"
            placeholder="Address"
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-lg border
                       focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        {/* CITY */}
        <div className="relative mb-3">
          <Users className="absolute left-3 top-3.5 w-4 h-4 text-green-500" />
          <input
            name="city"
            placeholder="City"
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-lg border
                      focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        {/* DATES */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-indigo-500" />
            <input
              type="date"
              name="eventStartDate"
              onChange={handleChange}
              className="w-full pl-10 p-3 rounded-lg border
                         focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-indigo-500" />
            <input
              type="date"
              name="eventEndDate"
              onChange={handleChange}
              className="w-full pl-10 p-3 rounded-lg border
                         focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>
        </div>

        {/* MAX VOLUNTEERS */}
        <div className="relative mb-4">
          <CheckCircle className="absolute left-3 top-3.5 w-4 h-4 text-emerald-500" />
          <input
            type="number"
            name="maxAllowedRegistrations"
            placeholder="Max Volunteers"
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-lg border
                      focus:border-none focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        {/* REGISTRATION TOGGLE */}
        <label className="flex items-center gap-3 mb-6 text-sm">
          <input
            type="checkbox"
            name="registrationAllowed"
            checked={form.registrationAllowed}
            onChange={handleChange}
            className="accent-indigo-600"
          />
          Allow volunteer registration
        </label>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border
                       hover:bg-gray-100 transition bg-gradient-to-br from-red-500  to-orange-500 text-white"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="
              px-5 py-2 rounded-lg text-white font-semibold
              bg-gradient-to-br from-indigo-600 to-blue-600
              hover:from-indigo-700 hover:to-emerald-700
              shadow-lg hover:shadow-xl
              transition-all duration-300
            "
          >
            Create Event
          </button>
        </div>
      </div>
    </div>
  );

};

export default CreateEventModal;
