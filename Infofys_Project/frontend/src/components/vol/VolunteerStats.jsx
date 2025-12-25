import { useEffect, useState } from "react";
import {
  getUpcomingEvents,
  getOngoingEvents,
  getCompletedEvents,
} from "../../api/eventApi";

const VolunteerStats = () => {
  const [stats, setStats] = useState({
    upcoming: 0,
    ongoing: 0,
    completed: 0,
  });

  useEffect(() => {
    Promise.all([
      getUpcomingEvents(),
      getOngoingEvents(),
      getCompletedEvents(),
    ]).then(([u, o, c]) => {
      setStats({
        upcoming: u.data.length,
        ongoing: o.data.length,
        completed: c.data.length,
      });
    });
  }, []);

  const cards = [
    { label: "Upcoming", value: stats.upcoming },
    { label: "Ongoing", value: stats.ongoing },
    { label: "Completed", value: stats.completed },
    {label:"Total",value:stats.upcoming+stats.ongoing+stats.completed}
  ];

  return (
    <div className="grid sm:grid-cols-3 gap-6 mb-8">
      {cards.map((c) => (
        <div key={c.label} className="bg-white rounded-2xl p-6 shadow">
          <p className="text-gray-500">{c.label}</p>
          <h2 className="text-3xl font-bold mt-2">{c.value}</h2>
        </div>
      ))}
    </div>
  );
};

export default VolunteerStats;
