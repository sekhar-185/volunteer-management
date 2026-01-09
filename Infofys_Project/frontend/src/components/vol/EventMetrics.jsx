import {
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Cell
} from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#e5e7eb"];

const EventMetrics = ({ registered, checkedIn, remaining }) => {
  const data = [
    { name: "Registered", value: registered },
    { name: "Checked In", value: checkedIn },
    { name: "Remaining", value: remaining },
  ];

  return (
    <div className="bg-white/70 backdrop-blur-xl border border-white/40
                    rounded-2xl p-6 shadow">

      <h3 className="font-semibold text-center mb-4">
        Volunteer Progress
      </h3>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EventMetrics;
