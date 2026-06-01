"use client";
import {
  LineChart, Line, BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
  FunnelChart, Funnel, LabelList,
} from "recharts";
import { monthlyRevenue, leadSources, conversionFunnel } from "@/lib/data/revenue";

const COLORS = ["#8B1A1A", "#C9A84C", "#1A1A1A", "#6B7280", "#D1D5DB"];

const teamPerformance = [
  { name: "Khushi S.",  leads: 18, confirmed: 12 },
  { name: "Rohit M.",   leads: 14, confirmed: 9  },
  { name: "Sneha P.",   leads: 22, confirmed: 15 },
  { name: "Vikram S.",  leads: 11, confirmed: 6  },
];

export default function AnalyticsPage() {
  const totalRevenue = monthlyRevenue.reduce((s, m) => s + m.revenue, 0);
  const totalEvents  = monthlyRevenue.reduce((s, m) => s + m.events, 0);
  const totalLeads   = monthlyRevenue.reduce((s, m) => s + m.leads, 0);
  const conversion   = Math.round((conversionFunnel[3].count / conversionFunnel[0].count) * 100);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <p className="text-heritageCrimson text-xs font-semibold tracking-widest uppercase mb-1">Business Intelligence</p>
        <h1 className="text-3xl font-bold text-inkBlack dark:text-white">Analytics</h1>
        <p className="text-gray-500 text-sm mt-1">Revenue trends, conversion funnel, team performance and lead sources.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
        {[
          { label: "Total Revenue",  value: `₹${(totalRevenue/100000).toFixed(1)}L`, sub: "Last 6 months",       color: "text-estateGold" },
          { label: "Total Events",   value: String(totalEvents),                      sub: "Last 6 months",       color: "text-heritageCrimson" },
          { label: "Total Leads",    value: String(totalLeads),                       sub: "Last 6 months",       color: "text-inkBlack dark:text-white" },
          { label: "Conversion",     value: `${conversion}%`,                         sub: "Enquiry → Confirmed", color: "text-green-600" },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-5 shadow-sm">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">{label}</p>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
            <p className="text-xs text-gray-400 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Revenue Line Chart */}
      <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm mb-6">
        <h2 className="font-semibold text-inkBlack dark:text-white mb-1">Monthly Revenue Trend</h2>
        <p className="text-xs text-gray-400 mb-6">Revenue in ₹ over the last 6 months</p>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} />
            <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} tickFormatter={(v) => `₹${v/1000}k`} />
            <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString()}`, "Revenue"]} />
            <Line type="monotone" dataKey="revenue" stroke="#8B1A1A" strokeWidth={2.5} dot={{ fill: "#8B1A1A", r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar + Pie row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

        {/* Events & Leads Bar */}
        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
          <h2 className="font-semibold text-inkBlack dark:text-white mb-1">Events & Leads per Month</h2>
          <p className="text-xs text-gray-400 mb-6">Volume comparison</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} />
              <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="events" fill="#8B1A1A" radius={[4,4,0,0]} name="Events" />
              <Bar dataKey="leads"  fill="#C9A84C" radius={[4,4,0,0]} name="Leads" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Lead Sources Pie */}
        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
          <h2 className="font-semibold text-inkBlack dark:text-white mb-1">Lead Sources</h2>
          <p className="text-xs text-gray-400 mb-6">Where leads come from</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={leadSources}
                dataKey="count"
                nameKey="source"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ name, payload }) => `${name} ${payload?.percentage ?? ""}%`}
                labelLine={false}
              >
                {leadSources.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Team Performance + Funnel row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Team Performance */}
        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
          <h2 className="font-semibold text-inkBlack dark:text-white mb-1">Team Performance</h2>
          <p className="text-xs text-gray-400 mb-6">Leads vs confirmed bookings per team member</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={teamPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9CA3AF" }} />
              <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="leads"     fill="#8B1A1A" radius={[4,4,0,0]} name="Leads" />
              <Bar dataKey="confirmed" fill="#C9A84C" radius={[4,4,0,0]} name="Confirmed" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
          <h2 className="font-semibold text-inkBlack dark:text-white mb-1">Conversion Funnel</h2>
          <p className="text-xs text-gray-400 mb-6">Lead stage drop-off</p>
          <ResponsiveContainer width="100%" height={240}>
            <FunnelChart>
              <Tooltip formatter={(value) => [`${value} leads`]} />
              <Funnel dataKey="count" data={conversionFunnel} isAnimationActive>
                {conversionFunnel.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
                <LabelList position="center" fill="#fff" fontSize={13} fontWeight={600} dataKey="stage" />
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}