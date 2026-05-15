"use client";

import { useState, useEffect, useCallback } from "react";
import type { Lead, VendorLead, SocietyLead } from "@/lib/leads-store";
import {
  Users,
  Building2,
  Phone,
  MapPin,
  Clock,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";

const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-500/20 text-blue-300 border border-blue-500/20",
  contacted: "bg-amber-500/20 text-amber-300 border border-amber-500/20",
  interested: "bg-green-500/20 text-green-300 border border-green-500/20",
  not_interested: "bg-zinc-500/20 text-zinc-400 border border-zinc-500/20",
  converted: "bg-purple-500/20 text-purple-300 border border-purple-500/20",
};

const STATUS_OPTIONS: Lead["status"][] = [
  "new",
  "contacted",
  "interested",
  "not_interested",
  "converted",
];

function isVendorLead(lead: Lead): lead is VendorLead {
  return lead.type === "vendor";
}

function isSocietyLead(lead: Lead): lead is SocietyLead {
  return lead.type === "society";
}

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState<"all" | "vendor" | "society">("all");
  const [loading, setLoading] = useState(true);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      setLeads(data);
    } catch {
      console.error("Failed to fetch leads");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  async function updateStatus(id: string, status: Lead["status"]) {
    await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchLeads();
  }

  const filtered = leads.filter((l) =>
    filter === "all" ? true : l.type === filter
  );

  const vendorCount = leads.filter((l) => l.type === "vendor").length;
  const societyCount = leads.filter((l) => l.type === "society").length;
  const newCount = leads.filter((l) => l.status === "new").length;
  const interestedCount = leads.filter((l) => l.status === "interested").length;

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <header className="glass-strong border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <Logo size={28} />
              <h1 className="text-xl font-bold text-white">
                Stall<span className="text-gradient-orange">Hub</span>{" "}
                <span className="text-zinc-500 font-normal">Dashboard</span>
              </h1>
            </Link>
          </div>
          <button
            onClick={fetchLeads}
            className="flex items-center gap-2 px-4 py-2 text-sm glass-strong hover:bg-white/10 rounded-lg transition-colors text-zinc-300"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Total Leads"
            value={leads.length}
            icon={<Users className="w-5 h-5" />}
            gradient="from-blue-500/20 to-cyan-500/20"
            iconColor="text-blue-400"
          />
          <StatCard
            label="Vendors"
            value={vendorCount}
            icon={<span className="text-lg">🍔</span>}
            gradient="from-orange-500/20 to-amber-500/20"
            iconColor="text-orange-400"
          />
          <StatCard
            label="Apartments & Villas"
            value={societyCount}
            icon={<Building2 className="w-5 h-5" />}
            gradient="from-green-500/20 to-emerald-500/20"
            iconColor="text-green-400"
          />
          <StatCard
            label="New / Interested"
            value={`${newCount} / ${interestedCount}`}
            icon={<Clock className="w-5 h-5" />}
            gradient="from-purple-500/20 to-violet-500/20"
            iconColor="text-purple-400"
          />
        </div>

        <div className="flex items-center gap-2 mb-6">
          {(["all", "vendor", "society"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/20"
                  : "glass text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {f === "all"
                ? "All Leads"
                : f === "vendor"
                  ? "Vendors"
                  : "Apartments & Villas"}
            </button>
          ))}
          <span className="text-sm text-zinc-600 ml-2">
            {filtered.length} leads
          </span>
        </div>

        {loading ? (
          <div className="text-center py-20 text-zinc-500">
            <div className="w-8 h-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
            Loading...
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-zinc-500">
              No leads yet. Share your landing page to start collecting!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered
              .sort(
                (a, b) =>
                  new Date(b.createdAt).getTime() -
                  new Date(a.createdAt).getTime()
              )
              .map((lead) => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  onUpdateStatus={updateStatus}
                />
              ))}
          </div>
        )}
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  gradient,
  iconColor,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  gradient: string;
  iconColor: string;
}) {
  return (
    <div className="glass rounded-xl border border-white/5 p-4 hover:border-white/10 transition-all duration-300">
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center ${iconColor}`}
        >
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-white">{value}</p>
          <p className="text-xs text-zinc-500">{label}</p>
        </div>
      </div>
    </div>
  );
}

function LeadCard({
  lead,
  onUpdateStatus,
}: {
  lead: Lead;
  onUpdateStatus: (id: string, status: Lead["status"]) => void;
}) {
  return (
    <div className="glass rounded-xl border border-white/5 p-5 hover:border-white/10 transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span
              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                lead.type === "vendor"
                  ? "bg-orange-500/20 text-orange-300 border border-orange-500/20"
                  : "bg-green-500/20 text-green-300 border border-green-500/20"
              }`}
            >
              {lead.type === "vendor" ? "🍔 Vendor" : "🏠 Apartment/Villa"}
            </span>
            <span
              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                STATUS_COLORS[lead.status]
              }`}
            >
              {lead.status.replace("_", " ")}
            </span>
            <span className="text-xs text-zinc-600">
              {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-white">{lead.name}</h3>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-500">
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              {lead.phone}
            </span>
            {isVendorLead(lead) && (
              <>
                <span className="flex items-center gap-1">
                  <span>🏪</span>
                  {lead.businessName}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {lead.area}
                </span>
                <span>📂 {lead.category}</span>
              </>
            )}
            {isSocietyLead(lead) && (
              <>
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {lead.apartmentName}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {lead.area}
                </span>
                <span>🎪 {lead.eventType}</span>
                {lead.eventDate && <span>📅 {lead.eventDate}</span>}
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={lead.status}
            onChange={(e) =>
              onUpdateStatus(lead.id, e.target.value as Lead["status"])
            }
            className="text-sm border border-white/10 rounded-lg px-3 py-1.5 bg-white/5 text-zinc-300 focus:ring-2 focus:ring-orange-500 outline-none"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s} className="bg-zinc-900">
                {s.replace("_", " ")}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
