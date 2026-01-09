import { useEffect, useState } from "react";
import CountUp from "react-countup";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  LineChart, Line, XAxis, YAxis,
  BarChart, Bar,
  ResponsiveContainer
} from "recharts";
import { getEventDailyTrend } from "../../api/eventApi";

const COLORS = ["#6366f1", "#22c55e", "#f97316"];

const EventAnalytics = ({ data, eventId }) => {
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    getEventDailyTrend(eventId).then(setTrend);
  }, [eventId]);

  if (!data) return null;

  const pieData = [
    { name: "Registered", value: data.registered },
    { name: "Checked In", value: data.checkedIn },
    { name: "Remaining", value: data.remaining },
  ];

  const barData = [
    { label: "Registered", count: data.registered },
    { label: "Checked In", count: data.checkedIn },
    { label: "Remaining", count: data.remaining },
  ];

  return (
    <div className="space-y-10 mt-8 animate-slideDown">

      {/* 🟣 PIE + 🟦 BAR */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* PIE */}
        <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border">
          <h3 className="font-semibold text-lg mb-4 text-center">
            Registration Distribution
          </h3>

          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                innerRadius={35}
                outerRadius={100}
                paddingAngle={5}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-3xl font-bold text-indigo-600">
              <CountUp end={data.registered} duration={1.2} />
            </span>
            <span className="text-xs text-gray-500">
              Total Registered
            </span>
          </div>
        </div>

        {/* BAR */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border">
          <h3 className="font-semibold text-lg mb-4 text-center">
            Volunteer Status
          </h3>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <XAxis dataKey="label" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="count"
                radius={[10, 10, 0, 0]}
              >
                {barData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* 📈 LINE TREND */}
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border">
        <h3 className="font-semibold text-lg mb-4 text-center">
          Daily Registration & Check-in Trend
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trend}>
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="registered"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ r: 4 }}
              isAnimationActive
              animationDuration={1200}
            />

            <Line
              type="monotone"
              dataKey="checkedIn"
              stroke="#22c55e"
              strokeWidth={3}
              dot={{ r: 4 }}
              isAnimationActive
              animationDuration={1400}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default EventAnalytics;
