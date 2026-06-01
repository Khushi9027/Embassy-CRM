// lib/dummy-data.ts

export const revenueData = [
  { month: "Jan", revenue: 420000, target: 400000 },
  { month: "Feb", revenue: 380000, target: 400000 },
  { month: "Mar", revenue: 510000, target: 450000 },
  { month: "Apr", revenue: 490000, target: 450000 },
  { month: "May", revenue: 620000, target: 500000 },
  { month: "Jun", revenue: 580000, target: 500000 },
];

export const pipelineLeads = {
  enquiry: [
    { id: "1", name: "Sharma Wedding", client: "Ravi Sharma", value: 250000, date: "2025-06-15" },
    { id: "2", name: "Corporate Gala", client: "TechCorp India", value: 180000, date: "2025-06-20" },
  ],
  tasting: [
    { id: "3", name: "Mehta Anniversary", client: "Priya Mehta", value: 95000, date: "2025-07-01" },
    { id: "4", name: "Embassy Ball", client: "French Consulate", value: 420000, date: "2025-07-10" },
  ],
  proposal: [
    { id: "5", name: "Kapoor Birthday", client: "Sunita Kapoor", value: 65000, date: "2025-07-20" },
  ],
  confirmed: [
    { id: "6", name: "Singh Reception", client: "Arjun Singh", value: 310000, date: "2025-08-05" },
    { id: "7", name: "IT Summit Lunch", client: "NASSCOM", value: 220000, date: "2025-08-12" },
  ],
};

export const upcomingEvents = [
  { id: "1", title: "Singh Reception", date: "Aug 5", type: "Wedding", value: "₹3,10,000" },
  { id: "2", title: "IT Summit Lunch", date: "Aug 12", type: "Corporate", value: "₹2,20,000" },
  { id: "3", title: "Embassy Ball", date: "Jul 10", type: "Diplomatic", value: "₹4,20,000" },
];

export const leadSources = [
  { name: "Referral", value: 42 },
  { name: "Website", value: 28 },
  { name: "Social Media", value: 15 },
  { name: "Walk-in", value: 10 },
  { name: "Other", value: 5 },
];

export const teamPerformance = [
  { name: "Anjali K.", leads: 18, closed: 12, revenue: 1200000 },
  { name: "Rohit M.", leads: 14, closed: 9, revenue: 890000 },
  { name: "Sneha P.", leads: 22, closed: 15, revenue: 1540000 },
  { name: "Vikram S.", leads: 11, closed: 7, revenue: 670000 },
];

export const clientProfile = {
  id: "1",
  name: "Arjun Singh",
  phone: "+91 98765 43210",
  email: "arjun.singh@example.com",
  company: "Singh Enterprises",
  totalEvents: 4,
  totalSpend: 980000,
  referrals: 3,
  preferences: ["Mughlai", "Continental", "Live counters", "Veg-heavy"],
  eventHistory: [
    { title: "Singh Wedding 2022", date: "Mar 2022", value: 280000, status: "Completed" },
    { title: "Anniversary Dinner 2023", date: "Sep 2023", value: 95000, status: "Completed" },
    { title: "Corporate Lunch 2024", date: "Feb 2024", value: 295000, status: "Completed" },
    { title: "Singh Reception 2025", date: "Aug 2025", value: 310000, status: "Upcoming" },
  ],
};