import { useEffect, useState } from "react";
import Navbar from "../../components/common/Navbar";
import ProfileHeader from "../../components/profileComp/ProfileHeader";
import ProfileInfoCard from "../../components/profileComp/ProfileInfoCard";
import ProfileEditCard from "../../components/profileComp/ProfileEditCard";
import { getMyProfile } from "../../api/eventApi";
import { toast } from "react-toastify";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async () => {
    try {
      const data = await getMyProfile();
      setProfile(data);
    } catch {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin size-6 border-3 border-current border-t-transparent text-indigo-600 rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        <ProfileHeader profile={profile} />

        <div className="grid md:grid-cols-2 gap-6">
          <ProfileInfoCard profile={profile} />
          <ProfileEditCard profile={profile} onUpdated={loadProfile} />
        </div>
      </div>
    </div>
  );
};

export default Profile;
