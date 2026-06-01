// app/pipeline/page.tsx
"use client";
import { useState } from "react";
import { DndContext, DragEndEvent, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { pipelineLeads } from "@/lib/dummy-data";

type Lead = { id: string; name: string; client: string; value: number; date: string };
type Stage = "enquiry" | "tasting" | "proposal" | "confirmed";

const STAGES: { key: Stage; label: string; color: string }[] = [
  { key: "enquiry", label: "Enquiry", color: "bg-blue-100 text-blue-700" },
  { key: "tasting", label: "Tasting", color: "bg-yellow-100 text-yellow-700" },
  { key: "proposal", label: "Proposal", color: "bg-orange-100 text-orange-700" },
  { key: "confirmed", label: "Confirmed", color: "bg-green-100 text-green-700" },
];

function LeadCard({ lead }: { lead: Lead }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: lead.id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes} {...listeners}
      className="bg-pureWhite border border-coolGrey rounded-xl p-4 cursor-grab shadow-sm hover:shadow-md transition-shadow"
    >
      <p className="font-semibold text-sm text-inkBlack">{lead.name}</p>
      <p className="text-xs text-inkBlack/50 mt-1">{lead.client}</p>
      <div className="flex justify-between items-center mt-3">
        <span className="text-xs font-bold text-estateGold">₹{(lead.value / 1000).toFixed(0)}K</span>
        <span className="text-xs text-inkBlack/40">{lead.date}</span>
      </div>
    </div>
  );
}

export default function PipelinePage() {
  const [columns, setColumns] = useState<Record<Stage, Lead[]>>(pipelineLeads as Record<Stage, Lead[]>);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;
    // Find source column
    const sourceCol = (Object.keys(columns) as Stage[]).find(k => columns[k].some(l => l.id === active.id));
    const destCol = (Object.keys(columns) as Stage[]).find(k => columns[k].some(l => l.id === over.id) || k === over.id);
    if (!sourceCol || !destCol) return;
    if (sourceCol === destCol) {
      const items = columns[sourceCol];
      const oldIndex = items.findIndex(l => l.id === active.id);
      const newIndex = items.findIndex(l => l.id === over.id);
      setColumns({ ...columns, [sourceCol]: arrayMove(items, oldIndex, newIndex) });
    } else {
      const lead = columns[sourceCol].find(l => l.id === active.id)!;
      setColumns({
        ...columns,
        [sourceCol]: columns[sourceCol].filter(l => l.id !== active.id),
        [destCol]: [...columns[destCol], lead],
      });
    }
  }

  return (
    <div className="pt-12 md:pt-0 space-y-6">
      <h1 className="text-2xl font-bold text-inkBlack">Sales Pipeline</h1>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {STAGES.map(({ key, label, color }) => (
            <div key={key} className="bg-ivoryParchment rounded-2xl p-4">
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${color}`}>{label}</span>
                <span className="text-xs text-inkBlack/40">{columns[key].length}</span>
              </div>
              <SortableContext items={columns[key].map(l => l.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3 min-h-[120px]">
                  {columns[key].map(lead => <LeadCard key={lead.id} lead={lead} />)}
                </div>
              </SortableContext>
            </div>
          ))}
        </div>
      </DndContext>
    </div>
  );
}