import { leads } from "@/lib/data/leads";
import Link from "next/link";

const stageColors: Record<string, string> = {
  Confirmed: "bg-green-100 text-green-700",
  Proposal:  "bg-blue-100 text-blue-700",
  Tasting:   "bg-yellow-100 text-yellow-700",
  Enquiry:   "bg-gray-100 text-gray-600",
};

const timeline = [
  { action: "Lead Created",      date: "2024-11-01", note: "Initial enquiry received via phone." },
  { action: "First Call Done",   date: "2024-11-03", note: "Discussed menu preferences and budget." },
  { action: "Tasting Scheduled", date: "2024-11-10", note: "Tasting appointment confirmed for Nov 20." },
  { action: "Proposal Sent",     date: "2024-11-22", note: "Detailed proposal with pricing sent via email." },
  { action: "Booking Confirmed", date: "2024-12-01", note: "Advance payment of ₹2L received." },
];

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Handle both "L001" and numeric "1" style IDs
  const lead =
    leads.find((l) => l.id === id) ||
    leads.find((l) => l.id === `L${String(id).padStart(3, "0")}`);

  if (!lead) {
    return (
      <div className="p-8 text-center">
        <p className="text-3xl font-bold text-estateGold mb-2">404</p>
        <p className="text-inkBlack dark:text-white font-semibold mb-4">
          Lead not found
        </p>
        <Link
          href="/leads"
          className="text-heritageCrimson text-sm hover:underline"
        >
          ← Back to Leads
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link
          href="/leads"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-heritageCrimson transition-colors mb-4"
        >
          ← Back to Leads
        </Link>
        <p className="text-xs text-gray-400 mb-1">
          <Link href="/leads" className="hover:text-heritageCrimson">Leads</Link>{" "}
          / {lead.clientName}
        </p>
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-inkBlack dark:text-white">
              {lead.clientName}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {lead.eventType} · {lead.eventDate} · {lead.guestCount} guests
            </p>
          </div>
          <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${stageColors[lead.stage]}`}>
            {lead.stage}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
          <h2 className="font-semibold text-inkBlack dark:text-white mb-4 text-sm uppercase tracking-wider">Contact</h2>
          <div className="space-y-3">
            {[
              { label: "Phone",       value: lead.phone },
              { label: "Email",       value: lead.email },
              { label: "Assigned To", value: lead.assignedTo },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-gray-400 text-xs mb-0.5">{label}</p>
                <p className="text-inkBlack dark:text-white font-medium text-sm">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
          <h2 className="font-semibold text-inkBlack dark:text-white mb-4 text-sm uppercase tracking-wider">Event Details</h2>
          <div className="space-y-3">
            {[
              { label: "Event Type", value: lead.eventType },
              { label: "Event Date", value: lead.eventDate },
              { label: "Guests",     value: String(lead.guestCount) },
              { label: "Created On", value: lead.createdAt },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-gray-400 text-xs mb-0.5">{label}</p>
                <p className="text-inkBlack dark:text-white font-medium text-sm">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
          <h2 className="font-semibold text-inkBlack dark:text-white mb-4 text-sm uppercase tracking-wider">Budget</h2>
          <p className="text-4xl font-bold text-estateGold mb-1">
            ₹{(lead.budget / 100000).toFixed(1)}L
          </p>
          <p className="text-xs text-gray-400 mb-4">Estimated budget</p>
          <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">Notes</p>
          <p className="text-inkBlack dark:text-white text-sm bg-ivoryParchment dark:bg-white/5 rounded-lg p-3 leading-relaxed">
            {lead.notes}
          </p>
        </div>
      </div>

      {/* Next Actions */}
      <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm mb-6">
        <h2 className="font-semibold text-inkBlack dark:text-white mb-4">Next Actions</h2>
        <div className="flex flex-wrap gap-3">
          {["Schedule Tasting", "Send Proposal", "Follow Up Call", "Confirm Booking"].map((action) => (
            <button key={action} className="px-4 py-2 bg-ivoryParchment dark:bg-white/5 border border-coolGrey dark:border-white/10 rounded-lg text-sm text-inkBlack dark:text-white hover:border-heritageCrimson hover:text-heritageCrimson transition-colors">
              {action}
            </button>
          ))}
        </div>
      </div>

      {/* Documents */}
      <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-inkBlack dark:text-white">Documents</h2>
          <button className="text-xs bg-heritageCrimson text-white px-3 py-1.5 rounded-lg hover:opacity-90 transition">+ Upload</button>
        </div>
        <div className="space-y-2">
          {[
            { name: "Proposal_v2.pdf",     size: "245 KB", date: "2024-11-22" },
            { name: "Menu_Selection.docx", size: "128 KB", date: "2024-11-15" },
            { name: "Venue_Layout.png",    size: "1.2 MB", date: "2024-11-10" },
          ].map((doc) => (
            <div key={doc.name} className="flex items-center justify-between p-3 bg-ivoryParchment dark:bg-white/5 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-heritageCrimson/10 rounded-lg flex items-center justify-center">
                  <span className="text-heritageCrimson text-xs font-bold">
                    {doc.name.split(".").pop()?.toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-inkBlack dark:text-white">{doc.name}</p>
                  <p className="text-xs text-gray-400">{doc.size} · {doc.date}</p>
                </div>
              </div>
              <button className="text-xs text-heritageCrimson hover:underline">Download</button>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-6 shadow-sm">
        <h2 className="font-semibold text-inkBlack dark:text-white mb-6">Activity Timeline</h2>
        <div className="relative">
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-coolGrey dark:bg-white/10" />
          <div className="space-y-6">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-4 relative">
                <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center z-10 ${
                  i === 0 ? "bg-heritageCrimson" : "bg-coolGrey dark:bg-white/20"
                }`}>
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex justify-between items-start flex-wrap gap-1">
                    <p className="font-medium text-inkBlack dark:text-white text-sm">{item.action}</p>
                    <p className="text-xs text-gray-400">{item.date}</p>
                  </div>
                  <p className="text-gray-500 text-sm mt-0.5">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}