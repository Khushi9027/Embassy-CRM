export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  totalEvents: number;
  totalSpend: number;
  lastEventDate: string;
  preferences: string[];
  referredBy: string | null;
  referrals: string[];
}

export const clients: Client[] = [
  {
    id: "C001",
    name: "Rajesh Mehta",
    phone: "+91 98765 43210",
    email: "rajesh@example.com",
    city: "Agra",
    totalEvents: 3,
    totalSpend: 1850000,
    lastEventDate: "2025-02-14",
    preferences: ["Mughlai", "Live Music", "Floral Decor"],
    referredBy: null,
    referrals: ["Sunita Agarwal", "Arjun Kapoor"],
  },
  {
    id: "C002",
    name: "Sunita Agarwal",
    phone: "+91 91234 56789",
    email: "sunita@techcorp.com",
    city: "Delhi",
    totalEvents: 2,
    totalSpend: 780000,
    lastEventDate: "2025-03-10",
    preferences: ["Vegetarian", "Continental", "Minimal Decor"],
    referredBy: "Rajesh Mehta",
    referrals: [],
  },
  {
    id: "C003",
    name: "Vikram Singh",
    phone: "+91 99887 76655",
    email: "vikram@example.com",
    city: "Agra",
    totalEvents: 1,
    totalSpend: 180000,
    lastEventDate: "2025-01-25",
    preferences: ["Rajasthani", "Outdoor", "Folk Music"],
    referredBy: null,
    referrals: [],
  },
  {
    id: "C004",
    name: "Deepa Nair",
    phone: "+91 87654 32109",
    email: "deepa@example.com",
    city: "Kochi",
    totalEvents: 1,
    totalSpend: 120000,
    lastEventDate: "2025-04-05",
    preferences: ["Fine Dining", "Minimal Decor", "South Indian"],
    referredBy: null,
    referrals: [],
  },
  {
    id: "C005",
    name: "Arjun Kapoor",
    phone: "+91 76543 21098",
    email: "arjun@example.com",
    city: "Mumbai",
    totalEvents: 1,
    totalSpend: 1200000,
    lastEventDate: "2025-05-20",
    preferences: ["Multi-cuisine", "Grand Setup", "Live Band"],
    referredBy: "Rajesh Mehta",
    referrals: [],
  },
];