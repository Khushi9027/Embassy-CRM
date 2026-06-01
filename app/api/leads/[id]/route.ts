import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  // Mock data
  const mockLeads: Record<string, any> = {
    "1": {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      status: "Active",
      company: "Embassy Catering",
      phone: "+91-9876543210",
      notes: "Interested in wedding catering package",
    },
    "2": {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      status: "Proposal Sent",
      company: "Luxury Events Co.",
      phone: "+91-9123456780",
      notes: "Requested tasting session next week",
    },
  };

  const lead = mockLeads[id];

  if (!lead) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  return NextResponse.json(lead);
}
