import { User, ShieldCheck } from "lucide-react";

const ProfileHeader = ({ profile }) => {
  const initials =
    profile.emailId?.charAt(0).toUpperCase() || "U";

  return (
    <div className="relative bg-white/70 backdrop-blur-xl border border-white/40
                    rounded-3xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">

      {/* GLOW STRIP */}
      <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl
                      bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400" />

      <div className="flex items-center gap-6">
        {/* AVATAR */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-br
                        from-indigo-500 to-emerald-500
                        flex items-center justify-center
                        text-white text-3xl font-bold shadow-lg">
          {initials}
        </div>

        {/* INFO */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {profile.emailId}
          </h1>

          <span className="inline-flex items-center gap-2 mt-2
                           px-3 py-1 rounded-full text-sm font-semibold
                           bg-indigo-100 text-indigo-700">
            <ShieldCheck className="w-4 h-4" />
            {profile.role}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
