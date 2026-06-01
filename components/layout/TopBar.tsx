"use client";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Bell, Search, X } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { leads } from "@/lib/data/leads";
import { clients } from "@/lib/data/clients";

const searchData = [
  ...leads.map((l) => ({
    label: l.clientName,
    sub: `Lead · ${l.eventType} · ${l.stage}`,
    href: `/leads/${l.id}`,
  })),
  ...clients.map((c) => ({
    label: c.name,
    sub: `Client · ${c.city}`,
    href: `/clients/${c.id}`,
  })),
];

export default function TopBar() {
  const { theme, toggle } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = query.trim().length > 0
    ? searchData.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  function handleSelect(href: string) {
    setQuery("");
    setOpen(false);
    router.push(href);
  }

  return (
    <header className="h-14 bg-pureWhite dark:bg-[#1C1C1C] border-b border-coolGrey dark:border-white/10 flex items-center justify-between px-6 shrink-0 relative z-30">
      
      {/* Search */}
      <div className="relative w-72">
        <div className="flex items-center gap-2 bg-ivoryParchment dark:bg-white/5 border border-coolGrey dark:border-white/10 rounded-lg px-3 py-1.5">
          <Search size={14} className="text-gray-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            placeholder="Search leads, clients..."
            className="bg-transparent text-sm text-inkBlack dark:text-white placeholder:text-gray-400 outline-none w-full"
          />
          {query && (
            <button onClick={() => { setQuery(""); setOpen(false); }}>
              <X size={14} className="text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        {/* Dropdown Results */}
        {open && results.length > 0 && (
          <div className="absolute top-full mt-1 left-0 w-full bg-pureWhite dark:bg-[#1C1C1C] border border-coolGrey dark:border-white/10 rounded-xl shadow-lg overflow-hidden">
            {results.map((item, i) => (
              <button
                key={i}
                onClick={() => handleSelect(item.href)}
                className="w-full text-left px-4 py-3 hover:bg-ivoryParchment dark:hover:bg-white/5 transition-colors border-b border-coolGrey dark:border-white/10 last:border-0"
              >
                <p className="text-sm font-medium text-inkBlack dark:text-white">{item.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
              </button>
            ))}
          </div>
        )}

        {/* No results */}
        {open && query.trim().length > 0 && results.length === 0 && (
          <div className="absolute top-full mt-1 left-0 w-full bg-pureWhite dark:bg-[#1C1C1C] border border-coolGrey dark:border-white/10 rounded-xl shadow-lg px-4 py-3">
            <p className="text-sm text-gray-400">No results for "{query}"</p>
          </div>
        )}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-ivoryParchment dark:hover:bg-white/5 transition">
          <Bell size={18} className="text-gray-500 dark:text-gray-400" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-heritageCrimson rounded-full" />
        </button>

        <button
          onClick={toggle}
          className="p-2 rounded-lg hover:bg-ivoryParchment dark:hover:bg-white/5 transition"
        >
          {theme === "dark"
            ? <Sun size={18} className="text-estateGold" />
            : <Moon size={18} className="text-gray-500" />
          }
        </button>

        <div className="w-8 h-8 rounded-full bg-heritageCrimson flex items-center justify-center text-white text-xs font-bold">
          KS
        </div>
      </div>
    </header>
  );
}