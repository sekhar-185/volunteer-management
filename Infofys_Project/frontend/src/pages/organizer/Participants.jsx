import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import { getParticipants } from "../../api/eventApi";
//import Spinner from "../../components/common/Spinner";
import { toast } from "react-toastify";


const Participants = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await getParticipants(eventId);
        setParticipants(res.Volunteers || []);
      } catch (err) {
        toast.error(err.response?.data || "Failed to load participants");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [eventId]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Checked-in Participants</h1>
          <button
           onClick={() => navigate("/organizer/dashboard")}
            className="px-4 py-2 border rounded-lg"
          >
            ← Back
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center mt-16">
            Loading...
          </div>
        ) : participants.length === 0 ? (
          <p className="text-gray-500 text-center">
            No participants checked-in yet.
          </p>
        ) : (
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="p-4">#</th>
                  <th className="p-4">Volunteer Email</th>
                </tr>
              </thead>
              <tbody>
                {participants.map((email, idx) => (
                  <tr
                    key={email}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="p-4">{idx + 1}</td>
                    <td className="p-4">{email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Participants;
