import React from 'react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';

const data = [
  { name: 'Mon', tasks: 12 },
  { name: 'Tue', tasks: 19 },
  { name: 'Wed', tasks: 15 },
  { name: 'Thu', tasks: 22 },
  { name: 'Fri', tasks: 30 },
  { name: 'Sat', tasks: 10 },
  { name: 'Sun', tasks: 8 },
];

const pieData = [
  { name: 'Done', value: 400 },
  { name: 'In Progress', value: 300 },
  { name: 'Blocked', value: 100 },
];

const COLORS = ['#FF4500', '#1A1A1A', '#E5E7EB'];

export const MetricsGrid = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Metric 1 */}
      <div className="bg-charcoal text-white rounded-2xl p-6 shadow-xl">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Project Velocity</p>
            <h3 className="text-3xl font-bold mt-1">84.2%</h3>
          </div>
          <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">+12.5%</span>
        </div>
        <div className="h-24">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line type="monotone" dataKey="tasks" stroke="#FF4500" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Metric 2 */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Sprint Health</p>
            <h3 className="text-3xl font-bold mt-1">Excellent</h3>
          </div>
          <span className="bg-orange-500/10 text-orange-600 text-xs font-bold px-2 py-1 rounded">On Track</span>
        </div>
        <div className="h-24">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <Bar dataKey="tasks" fill="#1A1A1A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Metric 3 */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="flex-1">
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Resource Allocation</p>
            <h3 className="text-3xl font-bold mt-1">78/100</h3>
            <p className="text-xs text-gray-400 mt-2">Optimal utilization detected</p>
          </div>
          <div className="w-24 h-24">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={25}
                  outerRadius={40}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
