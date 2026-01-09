import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const EventTrendChart = ({ trend }) => {
  if (!trend || trend.length === 0) {
    return (
      <div className="bg-white/70 backdrop-blur-xl border border-white/40
                      rounded-2xl p-6 text-center text-gray-500">
        No registration trend available yet
      </div>
    );
  }

  return (
    <div
      className="bg-white/70 backdrop-blur-xl border border-white/40
                 rounded-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
    >
      <h3 className="font-semibold text-center mb-4 flex items-center justify-center gap-2">
        📈 Registration & Check-in Trend
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={trend}>
          <XAxis
            dataKey="date"
            interval="preserveStartEnd"
            tick={{ fontSize: 11 }}
          />
          <YAxis allowDecimals={false} />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="registered"
            stroke="#6366f1"
            strokeWidth={3}
            dot={trend.length < 40}
            isAnimationActive
            animationDuration={1200}
          />

          <Line
            type="monotone"
            dataKey="checkedIn"
            stroke="#22c55e"
            strokeWidth={3}
            dot={trend.length < 40}
            isAnimationActive
            animationDuration={1400}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EventTrendChart;
