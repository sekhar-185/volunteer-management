const ProfileCard = ({ profile }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h2 className="text-xl font-semibold mb-4">
        Account Information
      </h2>

      <div className="space-y-4 text-sm">
        <div>
          <p className="text-gray-500">Email</p>
          <p className="font-medium">{profile.emailId}</p>
        </div>

        <div>
          <p className="text-gray-500">Role</p>
          <p className="font-medium">{profile.role}</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
