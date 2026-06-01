import Link from "next/link";
import { revenueData, upcomingEvents, pipelineLeads } from "@/lib/dummy-data";
import { TrendingUp, Calendar, Users, IndianRupee } from "lucide-react";
import { RevenueChart } from "@/components/charts/RevenueChart";

const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
const totalLeads = Object.values(pipelineLeads).flat().length;

export default function DashboardPage() {
  return (
    <div className="space-y-8 pt-12 md:pt-0">
      <div>
        <h1 className="text-2xl font-bold text-inkBlack">Good morning, Team Embassy 👋</h1>
        <p className="text-sm text-inkBlack/50 mt-1">Here's what's happening today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue (H1)", value: `₹${(totalRevenue/100000).toFixed(1)}L`, icon: IndianRupee, color: "text-estateGold" },
          { label: "Active Leads", value: totalLeads, icon: Users, color: "text-heritageCrimson" },
          { label: "Upcoming Events", value: upcomingEvents.length, icon: Calendar, color: "text-heritageCrimson" },
          { label: "Conversion Rate", value: "68%", icon: TrendingUp, color: "text-estateGold" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-pureWhite rounded-2xl p-5 shadow-sm border border-coolGrey">
            <div className={`${color} mb-3`}><Icon size={22} /></div>
            <div className="text-2xl font-bold text-inkBlack">{value}</div>
            <div className="text-xs text-inkBlack/50 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "View Pipeline", href: "/pipeline", color: "bg-heritageCrimson text-white" },
          { label: "Analytics", href: "/analytics", color: "bg-inkBlack text-white" },
          { label: "Calendar", href: "/calendar", color: "bg-estateGold text-inkBlack" },
          { label: "All Clients", href: "/clients", color: "bg-ivoryParchment text-inkBlack border border-coolGrey" },
        ].map(({ label, href, color }) => (
          <Link key={href} href={href} className={`${color} rounded-xl px-4 py-3 text-sm font-medium text-center hover:opacity-90 transition-opacity`}>
            {label}
          </Link>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-pureWhite rounded-2xl p-6 shadow-sm border border-coolGrey">
        <h2 className="text-base font-semibold text-inkBlack mb-4">Revenue vs Target</h2>
        <RevenueChart data={revenueData} />
      </div>

      {/* Upcoming Events */}
      <div className="bg-pureWhite rounded-2xl p-6 shadow-sm border border-coolGrey">
        <h2 className="text-base font-semibold text-inkBlack mb-4">Upcoming Events</h2>
        <div className="space-y-3">
          {upcomingEvents.map(e => (
            <div key={e.id} className="flex items-center justify-between py-3 border-b border-coolGrey last:border-0">
              <div>
                <p className="font-medium text-inkBlack text-sm">{e.title}</p>
                <p className="text-xs text-inkBlack/50">{e.date} · {e.type}</p>
              </div>
              <span className="text-sm font-semibold text-estateGold">{e.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}