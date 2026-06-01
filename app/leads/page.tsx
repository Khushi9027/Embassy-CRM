"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { leads } from "@/lib/data/leads";

const stageColors: Record<string, string> = {
  Confirmed: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  Proposal:  "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
  Tasting:   "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  Enquiry:   "bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400",
};

const STAGES = ["All", "Enquiry", "Tasting", "Proposal", "Confirmed"] as const;

export default function LeadsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");

  const filtered = leads.filter((l) => {
    const q = search.toLowerCase();
    const matchesSearch =
      l.clientName.toLowerCase().includes(q) ||
      l.eventType.toLowerCase().includes(q) ||
      l.assignedTo.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q);
    return matchesSearch && (stageFilter === "All" || l.stage === stageFilter);
  });

  const confirmedCount = leads.filter((l) => l.stage === "Confirmed").length;
  const totalBudget    = leads.reduce((s, l) => s + l.budget, 0);

  return (
    <div className="p-8">
      <div className="mb-8">
        <p className="text-heritageCrimson text-xs font-semibold tracking-widest uppercase mb-1">CRM</p>
        <h1 className="text-3xl font-bold text-inkBlack dark:text-white">Leads</h1>
        <p className="text-gray-500 text-sm mt-1">All leads across pipeline stages.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Leads",  value: leads.length,                        color: "text-inkBlack dark:text-white" },
          { label: "Confirmed",    value: confirmedCount,                       color: "text-green-600 dark:text-green-400" },
          { label: "In Pipeline",  value: leads.length - confirmedCount,        color: "text-heritageCrimson" },
          { label: "Total Value",  value: `Rs.${(totalBudget/100000).toFixed(0)}L`, color: "text-estateGold" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-5 shadow-sm">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{label}</p>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="px-6 py-4 border-b border-coolGrey dark:border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h2 className="font-semibold text-inkBlack dark:text-white shrink-0">
            All Leads <span className="text-gray-400 font-normal">({filtered.length})</span>
          </h2>
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads…"
              className="flex-1 sm:flex-none sm:w-44 px-3 py-1.5 text-sm border border-coolGrey dark:border-white/10 rounded-lg bg-transparent text-inkBlack dark:text-white placeholder-gray-400 focus:outline-none focus:border-heritageCrimson"
            />
            <div className="flex gap-1 flex-wrap">
              {STAGES.map((s) => (
                <button
                  key={s}
                  onClick={() => setStageFilter(s)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    stageFilter === s
                      ? "bg-heritageCrimson text-white"
                      : "bg-ivoryParchment dark:bg-white/5 text-gray-500 hover:text-heritageCrimson border border-coolGrey dark:border-white/10"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button className="bg-heritageCrimson text-white text-sm px-4 py-1.5 rounded-lg hover:opacity-90 transition whitespace-nowrap">
              + New Lead
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-ivoryParchment dark:bg-white/5">
              <tr>
                {["Client", "Event Type", "Event Date", "Guests", "Budget", "Stage", "Assigned To", ""].map((h) => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-coolGrey dark:divide-white/10">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-gray-400 text-sm">
                    No leads match your search.
                  </td>
                </tr>
              ) : filtered.map((lead) => (
                <tr
                  key={lead.id}
                  onClick={() => router.push(`/leads/${lead.id}`)}
                  className="hover:bg-ivoryParchment dark:hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-heritageCrimson/10 dark:bg-heritageCrimson/20 flex items-center justify-center text-heritageCrimson font-bold text-xs shrink-0">
                        {lead.clientName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-inkBlack dark:text-white">{lead.clientName}</p>
                        <p className="text-gray-400 text-xs">{lead.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{lead.eventType}</td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">{lead.eventDate}</td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{lead.guestCount}</td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">Rs.{lead.budget.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${stageColors[lead.stage]}`}>
                      {lead.stage}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{lead.assignedTo}</td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/leads/${lead.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="opacity-0 group-hover:opacity-100 text-heritageCrimson text-xs font-medium hover:underline transition-opacity"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}