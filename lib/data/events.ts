export interface CalendarEvent {
  id: string;
  title: string;
  client: string;
  date: string;
  endDate: string;
  category: "Wedding" | "Corporate" | "Birthday" | "Anniversary" | "Other";
  venue: string;
  guestCount: number;
  status: "Confirmed" | "Tentative";
}

export const events: CalendarEvent[] = [
  { id: "E001", title: "Mehta Wedding", client: "Rajesh Mehta", date: "2025-02-14", endDate: "2025-02-15", category: "Wedding", venue: "Taj Hotel Agra", guestCount: 500, status: "Confirmed" },
  { id: "E002", title: "TechCorp Annual Gala", client: "Sunita Agarwal", date: "2025-03-10", endDate: "2025-03-10", category: "Corporate", venue: "ITC Mughal Agra", guestCount: 200, status: "Confirmed" },
  { id: "E003", title: "Singh Birthday Bash", client: "Vikram Singh", date: "2025-01-25", endDate: "2025-01-25", category: "Birthday", venue: "Outdoor Lawn, Agra", guestCount: 150, status: "Tentative" },
];