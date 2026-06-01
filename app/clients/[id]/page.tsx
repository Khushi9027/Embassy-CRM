import { clients } from "@/lib/data/clients";
import Link from "next/link";

export default async function ClientProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Handle both "C001" and numeric "1" style IDs
  const client =
    clients.find((c) => c.id === id) ||
    clients.find((c) => c.id === `C${String(id).padStart(3, "0")}`);

  if (!client) {
    return (
      <div className="p-8 text-center">
        <p className="text-3xl font-bold text-estateGold mb-2">404</p>
        <p className="text-inkBlack dark:text-white font-semibold mb-4">Client not found</p>
        <Link href="/clients" className="text-heritageCrimson text-sm hover:underline">← Back to Clients</Link>
      </div>
    );
  }

  const eventHistory = [
    { name: "Wedding Reception",  date: "2023-12-10", guests: 400, spend: "₹8.2L", status: "Completed" },
    { name: "Anniversary Dinner", date: "2024-06-15", guests: 60,  spend: "₹1.8L", status: "Completed" },
    { name: "Corporate Lunch",    date: "2024-11-20", guests: 120, spend: "₹3.4L", status: "Completed" },
  ];

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link
          href="/clients"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-heritageCrimson transition-colors mb-4"
        >
          ← Back to Clients
        </Link>
        <p className="text-xs text-gray-400 mb-1">
          <Link href="/clients" className="hover:text-heritageCrimson">Clients</Link> / {client.name}
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="w-14 h-14 rounded-full bg-heritageCrimson flex items-center justify-center text-white font-bold text-lg">
            {client.name.split(" ").map(n => n[0]).join("").slice(0,2)}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-inkBlack dark:text-white">{client.name}</h1>
            <p className="text-gray-500 text-sm mt-0.5">{client.city} · {client.phone} · {client.email}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        {[
          { label: "Total Spend",     value: `₹${(client.totalSpend/100000).toFixed(1)}L`, color: "text-estateGold" },
          { label: "Total Events",    value: String(client.totalEvents),                   color: "text-heritageCrimson" },
          { label: "Referrals Given", value: String(client.referrals.length),              color: "text-inkBlack dark:text-white" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-5 shadow-sm">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">{label}</p>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
          <h2 className="font-semibold text-inkBlack dark:text-white mb-4">Preferences</h2>
          <div className="flex flex-wrap gap-2">
            {client.preferences.map((pref) => (
              <span key={pref} className="bg-ivoryParchment dark:bg-white/5 text-inkBlack dark:text-white text-sm px-3 py-1.5 rounded-full border border-coolGrey dark:border-white/10">
                {pref}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
          <h2 className="font-semibold text-inkBlack dark:text-white mb-4">Referral Network</h2>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Referred By</p>
              <p className="text-inkBlack dark:text-white font-medium">{client.referredBy ?? "Direct / Walk-in"}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">Has Referred</p>
              {client.referrals.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {client.referrals.map((r) => (
                    <span key={r} className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs px-3 py-1 rounded-full border border-green-200">
                      {r}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-xs italic">No referrals yet</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-coolGrey dark:border-white/10">
          <h2 className="font-semibold text-inkBlack dark:text-white">Event History</h2>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-ivoryParchment dark:bg-white/5">
            <tr>
              {["Event","Date","Guests","Spend","Status"].map(h => (
                <th key={h} className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-coolGrey dark:divide-white/10">
            {eventHistory.map((ev, i) => (
              <tr key={i} className="hover:bg-ivoryParchment dark:hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-medium text-inkBlack dark:text-white">{ev.name}</td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{ev.date}</td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{ev.guests}</td>
                <td className="px-6 py-4 text-estateGold font-semibold">{ev.spend}</td>
                <td className="px-6 py-4">
                  <span className="bg-green-100 dark:bg-green-900/20 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                    {ev.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}