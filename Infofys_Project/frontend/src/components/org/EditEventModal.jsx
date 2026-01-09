import { useState } from "react";
import { toast } from "react-toastify";
import { updateEvent } from "../../api/eventApi";
import { Users,Eye, Edit, Trash2,
FileText, Calendar, MapPin, CheckCircle,XCircle
  } from "lucide-react";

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
  <div className="fixed inset-0 flex items-center justify-center z-50">

    {/* BACKDROP */}
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-black/40 to-emerald-900/30 backdrop-blur-sm" />

    {/* MODAL */}
    <div
      className="
        relative w-[500px] p-6 rounded-2xl
        bg-white/80 backdrop-blur-xl
        border border-white/30
        shadow-[0_20px_50px_rgba(0,0,0,0.25)]
        animate-scaleIn
      "
    >
      {/* GLOW STRIP */}
      <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl
                      bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400" />

      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Edit className="w-5 h-5 text-indigo-600" />
        Edit Event
      </h2>

      {/* EVENT NAME */}
      <div className="relative mb-3">
        <FileText className="absolute left-3 top-3.5 w-4 h-4 text-blue-500" />
        <input
          name="name"
          placeholder="Event Title"
          value={form.name}
          onChange={handleChange}
          className="w-full pl-10 p-3 rounded-lg border
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* ADDRESS */}
      <div className="relative mb-3">
        <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-red-500" />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="w-full pl-10 p-3 rounded-lg border
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* CITY */}
      <div className="relative mb-3">
        <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-green-500" />
        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          className="w-full pl-10 p-3 rounded-lg border
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* DATES */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="relative">
          <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-indigo-500" />
          <input
            type="date"
            placeholder="Start Date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-lg border
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="relative">
          <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-indigo-500" />
          <input
            type="date"
            name="endDate"
            placeholder="End Date"
            value={form.endDate}
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-lg border
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* MAX REGISTRATIONS */}
      <div className="relative mb-6">
        <CheckCircle className="absolute left-3 top-3.5 w-4 h-4 text-emerald-500" />
        <input
          type="number"
          name="maximumAllowedRegistrations"
          value={form.maximumAllowedRegistrations}
          onChange={handleChange}
          className="w-full pl-10 p-3 rounded-lg border
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* ACTIONS */}
      <div className="flex justify-end gap-3">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg
                     hover:bg-gray-100 transition bg-gradient-to-br from-red-500  to-orange-500 text-white font-semibold "
        >
        <XCircle className='h-5 w-5 text-white'/>

        </button>

        <button
          onClick={handleUpdate}
          className="
            px-5 py-2 rounded-lg text-white font-semibold
            bg-gradient-to-r from-indigo-600 to-emerald-600
            hover:from-indigo-700 hover:to-emerald-700
            shadow-lg hover:shadow-xl
            transition-all duration-300
          "
        >
          Update Event
        </button>
      </div>
    </div>
  </div>
);

};

export default EditEventModal;
