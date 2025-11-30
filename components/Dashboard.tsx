import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import {
  COLORS,
  PLANNED_FDT_COLORS,
  FDT_PER_RING_DATA,
  FAT_SUM_DATA,
  QC_STATUS_DATA,
  CW_FEEDER_DATA,
  FIBER_DRILLING_DATA,
  GR_STATUS_DATA,
  DL_DATA,
  DURATION_DATA,
  FDT_STATUS_DATA,
  HEATMAP_DATA
} from '../constants';

const Dashboard: React.FC = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-br from-blue-800 via-blue-500 to-cyan-500 text-white py-6 px-8 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">FTTH Deployment Analysis Dashboard</h1>
              <p className="text-blue-100 mt-1">
                Fiber To The Home Network Deployment Monitoring <span className="text-white font-medium">| Report Period: 6/13/2025 to 11/23/2025</span>
              </p>
            </div>
            <div className="text-left md:text-right mt-4 md:mt-0">
              <div className="text-sm text-blue-100">Data Source</div>
              <div className="font-semibold">FTTH Deployment Data</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* KPI Cards */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Executive Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KpiCard
              title="Actual Done FDT"
              value="137"
              subtext="Distribution terminals"
              borderColor="border-blue-500"
            />
            <KpiCard
              title="Total Actual FAT Count"
              value="5,250"
              subtext="Access terminals"
              borderColor="border-green-500"
            />
            <KpiCard
              title="FAT/FDT Range"
              value="34 - 40"
              subtext="FAT per FDT distribution"
              borderColor="border-purple-500"
            />
            <KpiCard
              title="QC Done Rate"
              value="56.1%"
              subtext="115 of 205 complete"
              subtextColor="text-green-500"
              borderColor="border-emerald-500"
            />
          </div>
        </section>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Planned FDTs per Ring</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={FDT_PER_RING_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={60} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {FDT_PER_RING_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PLANNED_FDT_COLORS[index % PLANNED_FDT_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Actual FAT Sum per Ring</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={FAT_SUM_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill={COLORS.secondary} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">QC Status Distribution</h3>
            <div className="h-[300px] flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={QC_STATUS_DATA}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                  >
                    {QC_STATUS_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">CW Feeder Status Overview per Project</h3>
            <div className="h-[300px] flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CW_FEEDER_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {CW_FEEDER_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Fiber vs Drilling */}
        <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Fiber vs Drilling Length per Ring (meters)</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FIBER_DRILLING_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="ring" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(value: number) => value.toLocaleString()} />
                <Legend verticalAlign="top" height={36} />
                <Bar name="Total Fiber (m)" dataKey="fiber" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
                <Bar name="Drilling Length (m)" dataKey="drilling" fill={COLORS.warning} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">GR Status per Ring (Done vs Pending)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={GR_STATUS_DATA} stacked>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="ring" tick={{ fontSize: 12 }} />
                  <YAxis />
                  <Tooltip />
                  <Legend verticalAlign="top" />
                  <Bar name="Done" dataKey="done" stackId="a" fill={COLORS.success} radius={[0, 0, 4, 4]} />
                  <Bar name="Pending" dataKey="pending" stackId="a" fill={COLORS.warning} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribution Laying Status Details</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DL_DATA} stacked>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="ring" tick={{ fontSize: 12 }} />
                  <YAxis />
                  <Tooltip />
                  <Legend verticalAlign="top" />
                  <Bar name="Done" dataKey="done" stackId="a" fill={COLORS.success} />
                  <Bar name="In Progress" dataKey="in_progress" stackId="a" fill={COLORS.primary} />
                  <Bar name="No Status" dataKey="no_status" stackId="a" fill={COLORS.gray} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Duration */}
        <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Total Project Duration per Ring (Days)</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DURATION_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                <XAxis type="number" />
                <YAxis dataKey="ring" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="days" radius={[0, 6, 6, 0]}>
                  {DURATION_DATA.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.days > 80 ? COLORS.danger : entry.days > 40 ? COLORS.warning : COLORS.success} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Heatmap Table */}
        <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Ring Status Overview Heatmap</h3>
          <div className="overflow-x-auto scrollbar-hide">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Ring</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Civil FDT Completed</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Civil FDT Pending</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">GR Status</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">CW Feeder</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Splicing Closure</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Distribution Laying</th>
                </tr>
              </thead>
              <tbody>
                {HEATMAP_DATA.slice(0, 2).map((row, i) => (
                  <HeatmapRow key={row.ring} row={row} index={i} />
                ))}
                
                {/* Custom R2 Row */}
                <tr className="bg-blue-50 border-l-4 border-blue-400">
                  <td className="px-4 py-3">
                    <div className="text-sm font-bold text-gray-800">R2</div>
                    <div className="text-xs text-gray-500">(Dora, ENT, GZL)</div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex flex-col gap-1 items-center">
                      <span className="inline-block px-2 py-0.5 rounded bg-green-100 text-green-700 text-xs font-semibold">Dora: 4</span>
                      <span className="inline-block px-2 py-0.5 rounded bg-green-100 text-green-700 text-xs font-semibold">ENT: 2</span>
                      <span className="inline-block px-2 py-0.5 rounded bg-green-100 text-green-700 text-xs font-semibold">GZL: 3</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex flex-col gap-1 items-center">
                      <span className="inline-block px-2 py-0.5 rounded bg-gray-100 text-gray-500 text-xs font-semibold">Dora: 0</span>
                      <span className="inline-block px-2 py-0.5 rounded bg-gray-100 text-gray-500 text-xs font-semibold">ENT: 0</span>
                      <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-700 text-xs font-semibold">GZL: 9</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex flex-col gap-1 items-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-white text-xs font-medium bg-green-500">Dora: Done (4)</span>
                      <span className="inline-block px-2 py-0.5 rounded-full text-white text-xs font-medium bg-green-500">ENT: Done (2)</span>
                      <span className="inline-block px-2 py-0.5 rounded-full text-white text-xs font-medium bg-purple-500">GZL: 3 Done, 9 Pending</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex flex-col gap-1 items-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-white text-xs font-medium bg-amber-500">GZL: Pending (1)</span>
                      <span className="text-xs text-gray-500">Dora/ENT: No Data</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center"><StatusBadge status="nodata" tooltip="No data across all R2 projects" /></td>
                  <td className="px-4 py-3 text-center"><StatusBadge status="nodata" tooltip="No data across all R2 projects" /></td>
                </tr>

                {HEATMAP_DATA.slice(2).map((row, i) => (
                  <HeatmapRow key={row.ring} row={row} index={i + 3} />
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-4 mt-4 text-sm">
            <LegendItem color="bg-green-500" label="Done" />
            <LegendItem color="bg-amber-500" label="Pending" />
            <LegendItem color="bg-blue-500" label="In Progress" />
            <LegendItem color="bg-purple-500" label="Mixed" />
            <LegendItem color="bg-gray-500" label="No Data" />
          </div>
        </div>

        {/* Recommendations & Priorities */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200">
             <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Immediate Actions Required
            </h3>
            <ul className="space-y-3">
              <RecommendationItem color="bg-red-500" text="Investigate missing FAT and FDT values to ensure data integrity" />
              <RecommendationItem color="bg-red-500" text="Verify if the missing values are systematic or random" />
              <RecommendationItem color="bg-red-500" text="Monitor Sht R2 FDT with Ongoing QC status" />
              <RecommendationItem color="bg-red-500" text="Investigate zero-fiber and zero-drilling rings" />
              <RecommendationItem color="bg-red-500" text="Prioritize pending GR status rings: Sht R3, Sht R4, Sht R5" />
            </ul>
          </div>
          
           <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    Recommended Improvements
                </h3>
                <ul className="space-y-3">
                    <RecommendationItem color="bg-blue-500" text="Implement data validation checks during data entry" />
                    <RecommendationItem color="bg-blue-500" text="Standardize column naming conventions" />
                    <RecommendationItem color="bg-blue-500" text="Add data quality metrics to regular reporting" />
                    <RecommendationItem color="bg-blue-500" text="Add more detailed status categories for better tracking" />
                </ul>
            </div>
        </section>

        {/* Priority Rings */}
        <div className="bg-white rounded-xl p-6 shadow-md shadow-gray-200 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Priority Rings Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <PriorityCard 
                  title="Pending GR Status" 
                  colorClass="red" 
                  items={["Sht R3", "Sht R4", "Sht R5"]} 
                />
                <PriorityCard 
                  title="Pending CW Feeder" 
                  colorClass="amber" 
                  items={["R2", "Sht R3", "Sht R4", "Sht R5", "Tik R3"]} 
                />
                <PriorityCard 
                  title="In Progress CW Feeder" 
                  colorClass="blue" 
                  items={["SMR R3"]} 
                />
                <PriorityCard 
                  title="Longest Duration Projects" 
                  colorClass="purple" 
                  items={["Tik R1 (108 days)", "Sht R1 (89 days)"]} 
                />
                <PriorityCard 
                  title="Rapid Completions" 
                  colorClass="green" 
                  items={["Biji R2 (6 days)", "SMR R1 (29 days)"]} 
                />
            </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
            <p>FTTH Deployment Analysis Dashboard | Last Updated: {currentDate}</p>
        </div>
      </footer>
    </div>
  );
};

// --- Sub Components ---

const KpiCard: React.FC<{ title: string; value: string; subtext: string; subtextColor?: string; borderColor: string }> = ({ title, value, subtext, subtextColor = "text-gray-400", borderColor }) => (
  <div className={`bg-white rounded-xl p-5 shadow-md shadow-gray-200 border-l-4 transition-transform hover:-translate-y-1 hover:shadow-lg ${borderColor}`}>
    <div className="text-sm text-gray-500 font-medium">{title}</div>
    <div className="text-3xl font-bold text-gray-800 mt-1">{value}</div>
    <div className={`text-xs mt-1 ${subtextColor}`}>{subtext}</div>
  </div>
);

const HeatmapRow: React.FC<{ row: typeof HEATMAP_DATA[0], index: number }> = ({ row, index }) => (
  <tr className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
    <td className="px-4 py-3 text-sm font-medium text-gray-800">{row.ring}</td>
    <td className="px-4 py-3 text-center"><FdtCell ring={row.ring} type="done" /></td>
    <td className="px-4 py-3 text-center"><FdtCell ring={row.ring} type="pending" /></td>
    <td className="px-4 py-3 text-center"><StatusBadge status={row.gr} /></td>
    <td className="px-4 py-3 text-center"><StatusBadge status={row.cw} /></td>
    <td className="px-4 py-3 text-center"><StatusBadge status={row.splicing} /></td>
    <td className="px-4 py-3 text-center"><StatusBadge status={row.distribution} /></td>
  </tr>
);

const FdtCell: React.FC<{ ring: string, type: 'done' | 'pending' }> = ({ ring, type }) => {
  const data = FDT_STATUS_DATA[ring];
  if (!data) return <span className="text-gray-400 text-sm">-</span>;
  if (data.noData) return <span className="text-gray-400 text-sm">No Data</span>;
  
  const value = type === 'done' ? data.done : data.pending;
  const bgClass = type === 'done' 
    ? 'bg-green-100 text-green-700' 
    : (value > 0 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500');
    
  return <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${bgClass}`}>{value}</span>;
};

const StatusBadge: React.FC<{ status: string, tooltip?: string }> = ({ status, tooltip }) => {
  const statusMap: Record<string, { class: string; text: string }> = {
    done: { class: 'bg-green-500', text: 'Done' },
    pending: { class: 'bg-amber-500', text: 'Pending' },
    inprogress: { class: 'bg-blue-500', text: 'In Progress' },
    mixed: { class: 'bg-purple-500', text: 'Mixed' },
    nodata: { class: 'bg-gray-500', text: 'No Data' }
  };
  const s = statusMap[status] || statusMap.nodata;
  
  return (
    <span 
      className={`inline-block px-3 py-1 rounded-full text-white text-xs font-medium ${s.class}`} 
      title={tooltip}
    >
      {s.text}
    </span>
  );
};

const LegendItem: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <div className="flex items-center gap-2">
    <span className={`w-4 h-4 rounded ${color}`}></span> {label}
  </div>
);

const RecommendationItem: React.FC<{ color: string; text: string }> = ({ color, text }) => (
  <li className="flex items-start gap-3 text-sm text-gray-700">
    <span className={`w-2 h-2 ${color} rounded-full mt-1.5 flex-shrink-0`}></span>
    {text}
  </li>
);

const PriorityCard: React.FC<{ title: string; colorClass: string; items: string[] }> = ({ title, colorClass, items }) => {
  // Map color names to tailwind classes for bg/border/text
  const colorMap: Record<string, { bg: string, border: string, text: string, itemBg: string, itemText: string }> = {
    red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', itemBg: 'bg-red-100', itemText: 'text-red-700' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', itemBg: 'bg-amber-100', itemText: 'text-amber-700' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', itemBg: 'bg-blue-100', itemText: 'text-blue-700' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', itemBg: 'bg-purple-100', itemText: 'text-purple-700' },
    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', itemBg: 'bg-green-100', itemText: 'text-green-700' },
  };
  
  const c = colorMap[colorClass];

  return (
    <div className={`${c.bg} border ${c.border} rounded-lg p-4`}>
        <h4 className={`font-semibold ${c.text} text-sm mb-2`}>{title}</h4>
        <div className="flex flex-wrap gap-2">
            {items.map((item, i) => (
                <span key={i} className={`px-2 py-1 ${c.itemBg} ${c.itemText} text-xs rounded`}>{item}</span>
            ))}
        </div>
    </div>
  );
}

export default Dashboard;