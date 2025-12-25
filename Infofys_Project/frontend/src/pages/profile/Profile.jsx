import { useEffect, useState } from "react";
import Navbar from "../../components/common/Navbar";
import ProfileCard from "../../components/profileComp/ProfileCard";
import ProfileForm from "../../components/profileComp/ProfileForm";
import { getMyProfile } from "../../api/eventApi";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async () => {
    try {
      const data = await getMyProfile();
      setProfile(data);
    } catch (err) {
      console.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div
          className="animate-spin inline-block size-8 border-4 border-orange-600
                     border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>

        <div className="grid md:grid-cols-2 gap-6">
          <ProfileCard profile={profile} />
          <ProfileForm profile={profile} onUpdated={loadProfile} />
        </div>
      </div>
    </div>
  );
};

export default Profile;
