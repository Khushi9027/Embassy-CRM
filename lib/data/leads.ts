export type LeadStage = "Enquiry" | "Tasting" | "Proposal" | "Confirmed";

export interface Lead {
  id: string;
  clientName: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  budget: number;
  stage: LeadStage;
  assignedTo: string;
  phone: string;
  email: string;
  notes: string;
  createdAt: string;
}

export const leads: Lead[] = [
  {
    id: "L001",
    clientName: "Rajesh Mehta",
    eventType: "Wedding",
    eventDate: "2025-02-14",
    guestCount: 500,
    budget: 850000,
    stage: "Confirmed",
    assignedTo: "Priya Sharma",
    phone: "+91 98765 43210",
    email: "rajesh@example.com",
    notes: "Prefers Mughlai cuisine. VIP client.",
    createdAt: "2024-11-01",
  },
  {
    id: "L002",
    clientName: "Sunita Agarwal",
    eventType: "Corporate Gala",
    eventDate: "2025-03-10",
    guestCount: 200,
    budget: 450000,
    stage: "Proposal",
    assignedTo: "Amit Verma",
    phone: "+91 91234 56789",
    email: "sunita@techcorp.com",
    notes: "Needs vegetarian options only.",
    createdAt: "2024-11-05",
  },
  {
    id: "L003",
    clientName: "Vikram Singh",
    eventType: "Birthday Party",
    eventDate: "2025-01-25",
    guestCount: 150,
    budget: 180000,
    stage: "Tasting",
    assignedTo: "Priya Sharma",
    phone: "+91 99887 76655",
    email: "vikram@example.com",
    notes: "Theme: Rajasthani. Outdoor event.",
    createdAt: "2024-11-10",
  },
  {
    id: "L004",
    clientName: "Deepa Nair",
    eventType: "Anniversary Dinner",
    eventDate: "2025-04-05",
    guestCount: 80,
    budget: 120000,
    stage: "Enquiry",
    assignedTo: "Amit Verma",
    phone: "+91 87654 32109",
    email: "deepa@example.com",
    notes: "Fine dining setup required.",
    createdAt: "2024-11-15",
  },
  {
    id: "L005",
    clientName: "Arjun Kapoor",
    eventType: "Wedding Reception",
    eventDate: "2025-05-20",
    guestCount: 800,
    budget: 1200000,
    stage: "Enquiry",
    assignedTo: "Priya Sharma",
    phone: "+91 76543 21098",
    email: "arjun@example.com",
    notes: "Multi-cuisine buffet. High budget.",
    createdAt: "2024-11-18",
  },
];