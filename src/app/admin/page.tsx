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

const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  contacted: "bg-amber-100 text-amber-700",
  interested: "bg-green-100 text-green-700",
  not_interested: "bg-zinc-100 text-zinc-500",
  converted: "bg-purple-100 text-purple-700",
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
    <div className="min-h-screen bg-zinc-50">
      <header className="bg-white border-b border-zinc-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎪</span>
            <h1 className="text-xl font-bold text-zinc-900">
              Stall<span className="text-orange-500">Hub</span>{" "}
              <span className="text-zinc-400 font-normal">Dashboard</span>
            </h1>
          </div>
          <button
            onClick={fetchLeads}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors text-zinc-700"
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
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            label="Vendors"
            value={vendorCount}
            icon={<span className="text-lg">🍔</span>}
            color="bg-orange-50 text-orange-600"
          />
          <StatCard
            label="Societies"
            value={societyCount}
            icon={<Building2 className="w-5 h-5" />}
            color="bg-green-50 text-green-600"
          />
          <StatCard
            label="New / Interested"
            value={`${newCount} / ${interestedCount}`}
            icon={<Clock className="w-5 h-5" />}
            color="bg-purple-50 text-purple-600"
          />
        </div>

        <div className="flex items-center gap-2 mb-6">
          {(["all", "vendor", "society"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-zinc-900 text-white"
                  : "bg-white text-zinc-600 hover:bg-zinc-100 border border-zinc-200"
              }`}
            >
              {f === "all"
                ? "All Leads"
                : f === "vendor"
                  ? "Vendors"
                  : "Societies"}
            </button>
          ))}
          <span className="text-sm text-zinc-400 ml-2">
            {filtered.length} leads
          </span>
        </div>

        {loading ? (
          <div className="text-center py-20 text-zinc-400">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">📭</div>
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
  color,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-zinc-100 p-4">
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}
        >
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-zinc-900">{value}</p>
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
    <div className="bg-white rounded-xl border border-zinc-100 p-5 hover:shadow-sm transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                lead.type === "vendor"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {lead.type === "vendor" ? "🍔 Vendor" : "🏠 Society"}
            </span>
            <span
              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                STATUS_COLORS[lead.status]
              }`}
            >
              {lead.status.replace("_", " ")}
            </span>
            <span className="text-xs text-zinc-400">
              {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-zinc-900">{lead.name}</h3>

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
            className="text-sm border border-zinc-200 rounded-lg px-3 py-1.5 bg-white text-zinc-700"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s.replace("_", " ")}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
