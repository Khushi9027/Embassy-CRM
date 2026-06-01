"use client";
import Link from "next/link";
import { useState } from "react";
import { clients } from "@/lib/data/clients";

export default function ClientsPage() {
  const [search, setSearch] = useState("");

  const filtered = clients.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q)
    );
  });

  const totalRevenue = clients.reduce((s, c) => s + c.totalSpend, 0);
  const totalEvents  = clients.reduce((s, c) => s + c.totalEvents, 0);
  const avgSpend     = totalRevenue / clients.length;

  return (
    <div className="p-8">
      <div className="mb-8">
        <p className="text-heritageCrimson text-xs font-semibold tracking-widest uppercase mb-1">CRM</p>
        <h1 className="text-3xl font-bold text-inkBlack dark:text-white">Clients</h1>
        <p className="text-gray-500 text-sm mt-1">360° view of all Embassy clients. Click any card to see their full profile.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Clients",  value: clients.length,                                  color: "text-inkBlack dark:text-white" },
          { label: "Total Revenue",  value: `Rs.${(totalRevenue / 100000).toFixed(1)}L`,     color: "text-estateGold" },
          { label: "Total Events",   value: totalEvents,                                     color: "text-heritageCrimson" },
          { label: "Avg. Spend",     value: `Rs.${(avgSpend / 100000).toFixed(1)}L`,         color: "text-blue-500 dark:text-blue-400" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-5 shadow-sm">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{label}</p>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Search + count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-inkBlack dark:text-white">{filtered.length}</span> of {clients.length} clients
        </p>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, city, or email…"
          className="w-full sm:w-64 px-4 py-2 text-sm border border-coolGrey dark:border-white/10 rounded-xl bg-pureWhite dark:bg-[#1C1C1C] text-inkBlack dark:text-white placeholder-gray-400 focus:outline-none focus:border-heritageCrimson"
        />
      </div>

      {/* Client cards */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-gray-400 text-sm">No clients match your search.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((client) => (
            <Link
              key={client.id}
              href={`/clients/${client.id}`}
              className="group bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm hover:shadow-md hover:border-heritageCrimson/50 dark:hover:border-heritageCrimson/40 transition-all block"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-heritageCrimson flex items-center justify-center text-white font-bold text-sm shrink-0 group-hover:scale-105 transition-transform">
                    {client.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h2 className="font-bold text-inkBlack dark:text-white text-sm group-hover:text-heritageCrimson transition-colors">
                      {client.name}
                    </h2>
                    <p className="text-gray-400 text-xs">{client.city}</p>
                  </div>
                </div>
                <span className="bg-ivoryParchment dark:bg-white/5 text-heritageCrimson text-xs font-semibold px-2.5 py-1 rounded-full border border-heritageCrimson/20">
                  {client.totalEvents} event{client.totalEvents !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-ivoryParchment dark:bg-white/5 rounded-lg">
                <div>
                  <p className="text-gray-400 text-xs mb-0.5">Total Spend</p>
                  <p className="text-estateGold font-bold text-sm">Rs.{(client.totalSpend / 100000).toFixed(1)}L</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-0.5">Last Event</p>
                  <p className="text-inkBlack dark:text-white font-medium text-xs">{client.lastEventDate}</p>
                </div>
              </div>

              {/* Contact */}
              <div className="mb-4 space-y-1">
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{client.email}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{client.phone}</p>
              </div>

              {/* Preferences */}
              <div className="mb-4">
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">Preferences</p>
                <div className="flex flex-wrap gap-1.5">
                  {client.preferences.slice(0, 3).map((pref) => (
                    <span key={pref} className="bg-ivoryParchment dark:bg-white/5 text-inkBlack dark:text-gray-300 text-xs px-2 py-0.5 rounded-full border border-coolGrey dark:border-white/10">
                      {pref}
                    </span>
                  ))}
                  {client.preferences.length > 3 && (
                    <span className="text-gray-400 text-xs px-2 py-0.5">+{client.preferences.length - 3}</span>
                  )}
                </div>
              </div>

              {/* Referral info */}
              <div className="flex items-center justify-between pt-3 border-t border-coolGrey dark:border-white/10">
                <div className="text-xs text-gray-400">
                  {client.referredBy
                    ? <>Ref. by <span className="text-heritageCrimson font-medium">{client.referredBy.split(" ")[0]}</span></>
                    : <span className="italic">Direct client</span>
                  }
                  {client.referrals.length > 0 && (
                    <span className="ml-2 text-green-600 dark:text-green-400 font-medium">
                      · {client.referrals.length} referral{client.referrals.length > 1 ? "s" : ""}
                    </span>
                  )}
                </div>
                <span className="text-heritageCrimson text-xs font-medium group-hover:underline">View →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}