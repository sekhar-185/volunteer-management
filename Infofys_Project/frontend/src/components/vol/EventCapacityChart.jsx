import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#22c55e", "#f97316"];

const EventCapacityChart = ({ registered, remaining, total }) => {
  const percent = total
    ? Math.round((registered / total) * 100)
    : 0;

  const data = [
    { name: "Registered", value: registered },
    { name: "Remaining", value: remaining },
  ];

  return (
    <div className="relative bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow border  border-white/40
                                                                                                        shadow-[0_20px_60px_rgba(0,0,0,0.12)]">

      <h3 className="font-semibold mb-4 text-center">
        Capacity Utilization
      </h3>

      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={30}
            outerRadius={100}
            paddingAngle={4}
          >
            {data.map((_, i) => (
              <Cell
                key={i}
                fill={COLORS[i]}
                className="hover:scale-110 transition-transform duration-300"
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* CENTER TEXT */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-3xl font-bold text-green-600">
          {percent}%
        </span>
        <span className="text-xs text-gray-500">
          Filled
        </span>
      </div>

      {/* LEGEND */}
      <div className="flex justify-between text-sm mt-4 px-2">
        <span className="text-green-600 font-medium">
          ● Registered: {registered}
        </span>
        <span className="text-gray-500">
          ● Remaining: {remaining}
        </span>
      </div>
    </div>
  );
};

export default EventCapacityChart;
