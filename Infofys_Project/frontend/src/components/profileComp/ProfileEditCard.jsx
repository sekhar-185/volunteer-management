import { useState } from "react";
import { updateMyProfile } from "../../api/eventApi";
import { toast } from "react-toastify";
import { Save, Phone, MapPin } from "lucide-react";

const ProfileEditCard = ({ profile, onUpdated }) => {
  const [form, setForm] = useState({
    phone: profile.phone || "",
    address: profile.address || "",
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = async () => {
    try {
      setSaving(true);
      await updateMyProfile(form);
      toast.success("Profile updated");
      onUpdated();
    } catch {
      toast.error("Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="bg-white/70 backdrop-blur-xl rounded-3xl p-6
                 border border-white/40
                 shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
    >
      <h2 className="text-lg font-semibold mb-6">
        Edit Profile
      </h2>

      <div className="space-y-5">

        {/* PHONE */}
        <div className="relative">
          <Phone className="absolute left-4 top-3.5 w-5 h-5 text-emerald-500" />
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone number"
            className="
              w-full pl-12 pr-4 py-3 rounded-xl
              border border-gray-200
              focus:outline-none focus:ring-2
              focus:ring-emerald-500
            "
          />
        </div>

        {/* ADDRESS */}
        <div className="relative">
          <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-rose-500" />
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            rows={3}
            className="
              w-full pl-12 pr-4 py-3 rounded-xl resize-none
              border border-gray-200
              focus:outline-none focus:ring-2
              focus:ring-rose-500
            "
          />
        </div>

        {/* SAVE */}
        <button
          onClick={save}
          disabled={saving}
          className="
            w-full mt-2 flex items-center justify-center gap-2
            py-3 rounded-xl text-white font-semibold
            bg-gradient-to-r from-indigo-600 to-emerald-600
            hover:from-indigo-700 hover:to-emerald-700
            shadow-lg hover:shadow-xl
            transition disabled:opacity-60
          "
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Changes"}
        </button>

      </div>
    </div>
  );
};

export default ProfileEditCard;
