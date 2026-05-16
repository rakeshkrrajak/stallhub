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
  LogOut,
  Lock,
  Eye,
  EyeOff,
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

function LoginPage({
  onLogin,
}: {
  onLogin: () => void;
}) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        onLogin();
      } else {
        setError("Invalid password");
      }
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo size={48} />
          </div>
          <h1 className="text-2xl font-bold text-white">
            Stall<span className="text-gradient-orange">Hub</span>{" "}
            <span className="text-zinc-500 font-normal">Admin</span>
          </h1>
          <p className="text-sm text-zinc-500 mt-2">Enter your admin password to continue</p>
        </div>
        <form onSubmit={handleSubmit} className="glass rounded-xl border border-white/5 p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-zinc-400 mb-2">
              <Lock className="w-3.5 h-3.5 inline mr-1.5" />
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-600 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none pr-10"
                placeholder="Enter admin password"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          {error && (
            <p className="text-red-400 text-sm mb-4">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading || !password}
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white py-3 rounded-lg font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Verifying..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState<"all" | "vendor" | "society">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | Lead["status"]>("all");
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/auth");
        if (res.ok) {
          setAuthenticated(true);
        }
      } catch {
        // not authenticated
      } finally {
        setCheckingAuth(false);
      }
    }
    checkAuth();
  }, []);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      setLeads(data);
    } catch {
      console.error("Failed to fetch leads");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchLeads();
    }
  }, [authenticated, fetchLeads]);

  async function updateStatus(id: string, status: Lead["status"]) {
    await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchLeads();
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setLeads([]);
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <LoginPage
        onLogin={() => {
          setAuthenticated(true);
        }}
      />
    );
  }

  const filtered = leads
    .filter((l) => (filter === "all" ? true : l.type === filter))
    .filter((l) => (statusFilter === "all" ? true : l.status === statusFilter));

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
          <div className="flex items-center gap-3">
            <button
              onClick={fetchLeads}
              className="flex items-center gap-2 px-4 py-2 text-sm glass-strong hover:bg-white/10 rounded-lg transition-colors text-zinc-300"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm glass-strong hover:bg-red-500/10 rounded-lg transition-colors text-zinc-400 hover:text-red-400"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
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

        <div className="flex flex-col gap-3 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider mr-1">Type:</span>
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
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider mr-1">Status:</span>
            {(["all", ...STATUS_OPTIONS] as const).map((s) => {
              const count = s === "all" ? leads.length : leads.filter((l) => l.status === s).length;
              return (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
                    statusFilter === s
                      ? s === "all"
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/20"
                        : STATUS_COLORS[s] + " ring-1 ring-white/20"
                      : "glass text-zinc-500 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {s === "all" ? "All" : s.replace("_", " ")} ({count})
                </button>
              );
            })}
          </div>
          <span className="text-sm text-zinc-600">
            Showing {filtered.length} of {leads.length} leads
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

function DetailRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex gap-2">
      <span className="text-zinc-500 text-sm shrink-0">{label}:</span>
      <span className="text-zinc-300 text-sm">{value}</span>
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
          <div className="flex items-center gap-3 mb-3 flex-wrap">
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
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-white mb-3">{lead.name}</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5">
            <DetailRow label="📱 Phone" value={lead.phone} />
            <DetailRow label="📍 Area" value={lead.area} />

            {isVendorLead(lead) && (
              <>
                <DetailRow label="🏪 Business" value={lead.businessName} />
                <DetailRow label="📂 Category" value={lead.category.replace(/_/g, " ")} />
                <DetailRow label="📸 Instagram" value={lead.instagram} />
                <DetailRow label="📅 Events/Month" value={lead.eventsPerMonth.replace(/_/g, " ")} />
                <DetailRow label="💰 Price Range" value={lead.priceRange.replace(/_/g, " ")} />
                <DetailRow label="⚠️ Challenge" value={lead.challenge} />
              </>
            )}

            {isSocietyLead(lead) && (
              <>
                <DetailRow label="🏠 Apartment/Villa" value={lead.apartmentName} />
                <DetailRow label="🎪 Event Type" value={lead.eventType.replace(/_/g, " ")} />
                <DetailRow label="📅 Event Date" value={lead.eventDate} />
                <DetailRow label="🏪 Stalls Needed" value={lead.stallCount} />
                <DetailRow label="👥 Expected Footfall" value={lead.footfall} />
                <DetailRow label="💰 Budget" value={lead.budget.replace(/_/g, " ")} />
                <DetailRow label="📋 Current Method" value={lead.currentMethod} />
              </>
            )}

            <DetailRow label="🔗 Source" value={lead.source} />
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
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
