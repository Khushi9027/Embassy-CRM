"use client";
import { useState } from "react";
import { events as initialEvents, CalendarEvent } from "@/lib/data/events";
import { ChevronLeft, ChevronRight, Plus, Pencil, Trash2, X } from "lucide-react";

const categoryColors: Record<CalendarEvent["category"], string> = {
  Wedding:     "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800/50",
  Corporate:   "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/50",
  Birthday:    "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800/50",
  Anniversary: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800/50",
  Other:       "bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-white/10",
};

const timelineBg: Record<CalendarEvent["category"], string> = {
  Wedding:     "bg-red-500",
  Corporate:   "bg-blue-500",
  Birthday:    "bg-yellow-500",
  Anniversary: "bg-purple-500",
  Other:       "bg-gray-400",
};

const CATEGORIES: CalendarEvent["category"][] = ["Wedding", "Corporate", "Birthday", "Anniversary", "Other"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

type ModalMode = "view" | "edit" | "add" | "delete-confirm";

const BLANK = {
  title: "", client: "", date: "", endDate: "",
  category: "Other" as CalendarEvent["category"],
  venue: "", guestCount: 50,
  status: "Tentative" as CalendarEvent["status"],
};

const inputCls  = "w-full px-3 py-2 text-sm border border-coolGrey dark:border-white/10 rounded-lg bg-transparent text-inkBlack dark:text-white placeholder-gray-400 focus:outline-none focus:border-heritageCrimson";
const selectCls = "w-full px-3 py-2 text-sm border border-coolGrey dark:border-white/10 rounded-lg bg-pureWhite dark:bg-[#1C1C1C] text-inkBlack dark:text-white focus:outline-none focus:border-heritageCrimson";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs text-gray-400 mb-1 block">{label}</label>
      {children}
    </div>
  );
}

export default function CalendarPage() {
  const [view, setView]               = useState<"month" | "agenda" | "timeline">("month");
  const [current, setCurrent]         = useState(new Date(2025, 1, 1));
  const [localEvents, setLocalEvents] = useState<CalendarEvent[]>(initialEvents);
  const [selected, setSelected]       = useState<CalendarEvent | null>(null);
  const [modalMode, setModalMode]     = useState<ModalMode>("view");
  const [form, setForm]               = useState(BLANK);

  const year        = current.getFullYear();
  const month = current.getMonth();
  const firstDay    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  function toDateStr(day: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }
  function eventsOnDay(day: number) {
    return localEvents.filter((e) => e.date === toDateStr(day));
  }

  function openAdd(date = "") {
    setForm({ ...BLANK, date, endDate: date });
    setSelected(null);
    setModalMode("add");
  }
  function openView(event: CalendarEvent) {
    setSelected(event);
    setModalMode("view");
  }
  function openEdit(event: CalendarEvent) {
    setForm({
      title: event.title, client: event.client, date: event.date,
      endDate: event.endDate, category: event.category, venue: event.venue,
      guestCount: event.guestCount, status: event.status,
    });
    setSelected(event);
    setModalMode("edit");
  }
  function saveEvent() {
    if (!form.title.trim() || !form.date) return;
    const payload = { ...form, endDate: form.endDate || form.date };
    if (modalMode === "add") {
      setLocalEvents((prev) => [...prev, { ...payload, id: `E${String(prev.length + 1).padStart(3, "0")}` }]);
    } else if (modalMode === "edit" && selected) {
      setLocalEvents((prev) => prev.map((e) => (e.id === selected.id ? { ...e, ...payload } : e)));
    }
    closeModal();
  }
  function deleteEvent() {
    if (!selected) return;
    setLocalEvents((prev) => prev.filter((e) => e.id !== selected.id));
    closeModal();
  }
  function closeModal() {
    setSelected(null);
    setModalMode("view");
    setForm(BLANK);
  }

  const showModal = modalMode === "add" || selected !== null;

  return (
    <div className="p-8">
      {/* ── Header ── */}
      <div className="flex justify-between items-start mb-8 flex-wrap gap-4">
        <div>
          <p className="text-heritageCrimson text-xs font-semibold tracking-widest uppercase mb-1">Schedule</p>
          <h1 className="text-3xl font-bold text-inkBlack dark:text-white">Event Calendar</h1>
          <p className="text-gray-500 text-sm mt-1">Click a date to add an event · click an event to view, edit or delete.</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => openAdd()}
            className="flex items-center gap-2 bg-heritageCrimson text-white text-sm px-4 py-2 rounded-lg hover:opacity-90 transition"
          >
            <Plus size={16} /> New Event
          </button>
          {(["month","agenda","timeline"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                view === v ? "bg-heritageCrimson text-white" : "bg-pureWhite dark:bg-white/5 border border-coolGrey dark:border-white/10 text-gray-500 hover:border-heritageCrimson"
              }`}>
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Month Navigator */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => setCurrent(new Date(year, month - 1, 1))} className="p-2 rounded-lg border border-coolGrey dark:border-white/10 hover:bg-ivoryParchment dark:hover:bg-white/5 transition">
          <ChevronLeft size={16} />
        </button>
        <h2 className="text-lg font-semibold text-inkBlack dark:text-white w-48 text-center">{MONTHS[month]} {year}</h2>
        <button onClick={() => setCurrent(new Date(year, month + 1, 1))} className="p-2 rounded-lg border border-coolGrey dark:border-white/10 hover:bg-ivoryParchment dark:hover:bg-white/5 transition">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* ══ MODAL ══ */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-2xl p-6 max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>

            {/* VIEW */}
            {modalMode === "view" && selected && (<>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-bold text-inkBlack dark:text-white">{selected.title}</h2>
                  <p className="text-gray-400 text-sm mt-0.5">{selected.client}</p>
                </div>
                <button onClick={closeModal} className="text-gray-400 hover:text-inkBlack dark:hover:text-white p-1 transition"><X size={18} /></button>
              </div>
              <div className="space-y-2.5 text-sm mb-4">
                {[
                  { label: "Date",     value: selected.date },
                  { label: "End Date", value: selected.endDate },
                  { label: "Venue",    value: selected.venue || "—" },
                  { label: "Guests",   value: String(selected.guestCount) },
                  { label: "Category", value: selected.category },
                  { label: "Status",   value: selected.status },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-gray-400">{label}</span>
                    <span className="font-medium text-inkBlack dark:text-white">{value}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 mb-5">
                <span className={`text-xs px-3 py-1 rounded-full border font-medium ${categoryColors[selected.category]}`}>{selected.category}</span>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${selected.status === "Confirmed" ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400" : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"}`}>{selected.status}</span>
              </div>
              <div className="flex gap-2 pt-4 border-t border-coolGrey dark:border-white/10">
                <button onClick={() => openEdit(selected)} className="flex-1 flex items-center justify-center gap-1.5 bg-ivoryParchment dark:bg-white/5 text-inkBlack dark:text-white text-sm font-medium py-2 rounded-lg border border-coolGrey dark:border-white/10 hover:bg-heritageCrimson hover:text-white hover:border-transparent transition-all">
                  <Pencil size={13} /> Edit
                </button>
                <button onClick={() => setModalMode("delete-confirm")} className="flex-1 flex items-center justify-center gap-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium py-2 rounded-lg border border-red-200 dark:border-red-800/50 hover:bg-red-600 hover:text-white hover:border-transparent transition-all">
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </>)}

            {/* DELETE CONFIRM */}
            {modalMode === "delete-confirm" && selected && (<>
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-lg font-bold text-inkBlack dark:text-white">Delete Event?</h2>
                <button onClick={() => setModalMode("view")} className="text-gray-400 hover:text-inkBlack dark:hover:text-white p-1"><X size={18} /></button>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-inkBlack dark:text-white">"{selected.title}"</span>?
                This cannot be undone.
              </p>
              <div className="flex gap-2">
                <button onClick={() => setModalMode("view")} className="flex-1 bg-ivoryParchment dark:bg-white/5 text-inkBlack dark:text-white text-sm font-medium py-2 rounded-lg border border-coolGrey dark:border-white/10 hover:opacity-80 transition">Cancel</button>
                <button onClick={deleteEvent} className="flex-1 bg-red-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-red-700 transition">Yes, Delete</button>
              </div>
            </>)}

            {/* ADD / EDIT FORM */}
            {(modalMode === "add" || modalMode === "edit") && (<>
              <div className="flex justify-between items-start mb-5">
                <h2 className="text-lg font-bold text-inkBlack dark:text-white">
                  {modalMode === "add" ? "Add New Event" : "Edit Event"}
                </h2>
                <button onClick={closeModal} className="text-gray-400 hover:text-inkBlack dark:hover:text-white p-1"><X size={18} /></button>
              </div>
              <div className="space-y-3">
                <Field label="Event Title *">
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Sharma Wedding" className={inputCls} />
                </Field>
                <Field label="Client Name">
                  <input value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} placeholder="e.g. Ravi Sharma" className={inputCls} />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Start Date *">
                    <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value, endDate: form.endDate || e.target.value })} className={inputCls} />
                  </Field>
                  <Field label="End Date">
                    <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className={inputCls} />
                  </Field>
                  <Field label="Category">
                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as CalendarEvent["category"] })} className={selectCls}>
                      {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field label="Status">
                    <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CalendarEvent["status"] })} className={selectCls}>
                      <option>Confirmed</option>
                      <option>Tentative</option>
                    </select>
                  </Field>
                </div>
                <Field label="Venue">
                  <input value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} placeholder="e.g. Taj Hotel Agra" className={inputCls} />
                </Field>
                <Field label="Guest Count">
                  <input type="number" min={1} value={form.guestCount} onChange={(e) => setForm({ ...form, guestCount: Number(e.target.value) })} className={inputCls} />
                </Field>
              </div>
              <div className="flex gap-2 mt-6 pt-4 border-t border-coolGrey dark:border-white/10">
                <button onClick={closeModal} className="flex-1 bg-ivoryParchment dark:bg-white/5 text-inkBlack dark:text-white text-sm font-medium py-2 rounded-lg border border-coolGrey dark:border-white/10 hover:opacity-80 transition">Cancel</button>
                <button onClick={saveEvent} disabled={!form.title.trim() || !form.date} className="flex-1 bg-heritageCrimson text-white text-sm font-medium py-2 rounded-lg hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed">
                  {modalMode === "add" ? "Add Event" : "Save Changes"}
                </button>
              </div>
            </>)}

          </div>
        </div>
      )}

      {/* MONTH VIEW */}
      {view === "month" && (
        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 shadow-sm overflow-hidden">
          <div className="grid grid-cols-7 border-b border-coolGrey dark:border-white/10">
            {DAYS.map((d) => (
              <div key={d} className="py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((day, i) => {
              const dayEvents = day ? eventsOnDay(day) : [];
              return (
                <div
                  key={i}
                  onClick={() => day && openAdd(toDateStr(day))}
                  className={`min-h-[96px] p-2 border-b border-r border-coolGrey dark:border-white/10 last:border-r-0 transition-colors ${
                    day ? "hover:bg-ivoryParchment dark:hover:bg-white/5 cursor-pointer" : "bg-gray-50/50 dark:bg-black/20"
                  }`}
                >
                  {day && (<>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">{day}</span>
                      <Plus size={11} className="text-gray-300 dark:text-white/20" />
                    </div>
                    <div className="space-y-1">
                      {dayEvents.map((e) => (
                        <button
                          key={e.id}
                          onClick={(ev) => { ev.stopPropagation(); openView(e); }}
                          className={`w-full text-left text-xs px-1.5 py-0.5 rounded border truncate hover:opacity-80 transition ${categoryColors[e.category]}`}
                        >
                          {e.title}
                        </button>
                      ))}
                    </div>
                  </>)}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* AGENDA VIEW */}
      {view === "agenda" && (
        <div className="space-y-3">
          {localEvents.length === 0 && (
            <div className="text-center py-16 text-gray-400 text-sm">No events yet. Click "New Event" to add one.</div>
          )}
          {localEvents.map((event) => (
            <div key={event.id} className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 p-5 shadow-sm flex gap-5 items-start hover:border-heritageCrimson/50 transition-colors group">
              <div className="text-center min-w-[52px]">
                <p className="text-2xl font-bold text-heritageCrimson">{new Date(event.date).getDate()}</p>
                <p className="text-xs text-gray-400">{MONTHS[new Date(event.date).getMonth()].slice(0,3)}</p>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <h3 className="font-semibold text-inkBlack dark:text-white">{event.title}</h3>
                    <p className="text-sm text-gray-400">{event.client} · {event.venue}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <span className={`text-xs px-2 py-1 rounded-full border font-medium ${categoryColors[event.category]}`}>{event.category}</span>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${event.status === "Confirmed" ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400" : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"}`}>{event.status}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-2">{event.guestCount} guests</p>
              </div>
              <div className="flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                <button onClick={() => openView(event)} title="View" className="p-1.5 rounded-lg bg-ivoryParchment dark:bg-white/5 text-gray-500 hover:text-inkBlack dark:hover:text-white transition">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                </button>
                <button onClick={() => openEdit(event)} title="Edit" className="p-1.5 rounded-lg bg-ivoryParchment dark:bg-white/5 text-gray-500 hover:text-heritageCrimson transition">
                  <Pencil size={13} />
                </button>
                <button onClick={() => { setSelected(event); setModalMode("delete-confirm"); }} title="Delete" className="p-1.5 rounded-lg bg-ivoryParchment dark:bg-white/5 text-gray-500 hover:text-red-500 transition">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TIMELINE VIEW */}
      {view === "timeline" && (
        <div className="bg-pureWhite dark:bg-[#1C1C1C] rounded-xl border border-coolGrey dark:border-white/10 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-coolGrey dark:border-white/10">
            <p className="text-sm text-gray-500">All events on a timeline — hover to edit or delete</p>
          </div>
          {localEvents.length === 0 && (
            <div className="text-center py-16 text-gray-400 text-sm">No events yet.</div>
          )}
          <div className="p-6">
            <div className="relative">
              <div className="absolute left-32 top-0 bottom-0 w-0.5 bg-coolGrey dark:bg-white/10" />
              <div className="space-y-8">
                {localEvents.map((event) => (
                  <div key={event.id} className="flex gap-6 items-start group">
                    <div className="w-28 shrink-0 text-right">
                      <p className="text-sm font-semibold text-inkBlack dark:text-white">{new Date(event.date).getDate()} {MONTHS[new Date(event.date).getMonth()].slice(0,3)}</p>
                      <p className="text-xs text-gray-400">{new Date(event.date).getFullYear()}</p>
                    </div>
                    <div className="relative flex items-center justify-center shrink-0" style={{ width: 16 }}>
                      <div className={`w-4 h-4 rounded-full ${timelineBg[event.category]} border-2 border-white dark:border-[#1C1C1C] group-hover:scale-125 transition-transform`} />
                    </div>
                    <div className="flex-1 bg-ivoryParchment dark:bg-white/5 rounded-xl p-4 border border-transparent group-hover:border-heritageCrimson/40 transition-colors">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <h3 className="font-semibold text-inkBlack dark:text-white text-sm">{event.title}</h3>
                          <p className="text-xs text-gray-400 mt-0.5">{event.client} · {event.venue}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${categoryColors[event.category]}`}>{event.category}</span>
                          <button onClick={() => openEdit(event)} title="Edit" className="p-1 rounded text-gray-400 hover:text-heritageCrimson transition opacity-0 group-hover:opacity-100"><Pencil size={12} /></button>
                          <button onClick={() => { setSelected(event); setModalMode("delete-confirm"); }} title="Delete" className="p-1 rounded text-gray-400 hover:text-red-500 transition opacity-0 group-hover:opacity-100"><Trash2 size={12} /></button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">{event.guestCount} guests · {event.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-3">
        {Object.entries(categoryColors).map(([cat, cls]) => (
          <span key={cat} className={`text-xs px-3 py-1 rounded-full border font-medium ${cls}`}>{cat}</span>
        ))}
      </div>
    </div>
  );
}