import { Mail, Phone, MapPin } from "lucide-react";

const InfoItem = ({ icon: Icon, label, value, color }) => {
  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl
                  bg-gradient-to-br ${color}
                  text-white shadow-md hover:scale-[1.02] transition`}
    >
      <div className="p-3 rounded-xl bg-white/20 backdrop-blur">
        <Icon className="w-5 h-5 text-white" />
      </div>

      <div>
        <p className="text-xs opacity-80">{label}</p>
        <p className="font-semibold text-sm">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
};

const ProfileInfoCard = ({ profile }) => {
  return (
    <div
      className="bg-white/70 backdrop-blur-xl rounded-3xl p-6
                 border border-white/40
                 shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
    >
      <h2 className="text-lg font-semibold mb-6">
        Account Details
      </h2>

      <div className="space-y-4">
        <InfoItem
          icon={Mail}
          label="Email Address"
          value={profile.emailId}
          color="from-indigo-500 to-blue-500"
        />

        <InfoItem
          icon={Phone}
          label="Phone Number"
          value={profile.phone}
          color="from-emerald-500 to-green-500"
        />

        <InfoItem
          icon={MapPin}
          label="Address"
          value={profile.address}
          color="from-rose-500 to-orange-500"
        />
      </div>
    </div>
  );
};

export default ProfileInfoCard;
