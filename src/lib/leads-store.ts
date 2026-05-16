import { getSupabase } from "./supabase";

export interface VendorLead {
  id: string;
  type: "vendor";
  name: string;
  phone: string;
  businessName: string;
  category: string;
  instagram: string;
  area: string;
  eventsPerMonth: string;
  priceRange: string;
  challenge: string;
  status: "new" | "contacted" | "interested" | "not_interested" | "converted";
  notes: string;
  source: string;
  createdAt: string;
}

export interface SocietyLead {
  id: string;
  type: "society";
  name: string;
  phone: string;
  apartmentName: string;
  area: string;
  eventType: string;
  eventDate: string;
  stallCount: string;
  footfall: string;
  budget: string;
  currentMethod: string;
  status: "new" | "contacted" | "interested" | "not_interested" | "converted";
  notes: string;
  source: string;
  createdAt: string;
}

export type Lead = VendorLead | SocietyLead;

interface LeadRow {
  id: string;
  type: string;
  name: string;
  phone: string;
  business_name: string | null;
  category: string | null;
  instagram: string | null;
  area: string;
  events_per_month: string | null;
  price_range: string | null;
  challenge: string | null;
  apartment_name: string | null;
  event_type: string | null;
  event_date: string | null;
  stall_count: string | null;
  footfall: string | null;
  budget: string | null;
  current_method: string | null;
  status: string;
  notes: string;
  source: string;
  created_at: string;
}

function rowToLead(row: LeadRow): Lead {
  if (row.type === "vendor") {
    return {
      id: row.id,
      type: "vendor",
      name: row.name,
      phone: row.phone,
      businessName: row.business_name || "",
      category: row.category || "",
      instagram: row.instagram || "",
      area: row.area,
      eventsPerMonth: row.events_per_month || "",
      priceRange: row.price_range || "",
      challenge: row.challenge || "",
      status: row.status as Lead["status"],
      notes: row.notes,
      source: row.source,
      createdAt: row.created_at,
    };
  }
  return {
    id: row.id,
    type: "society",
    name: row.name,
    phone: row.phone,
    apartmentName: row.apartment_name || "",
    area: row.area,
    eventType: row.event_type || "",
    eventDate: row.event_date || "",
    stallCount: row.stall_count || "",
    footfall: row.footfall || "",
    budget: row.budget || "",
    currentMethod: row.current_method || "",
    status: row.status as Lead["status"],
    notes: row.notes,
    source: row.source,
    createdAt: row.created_at,
  };
}

export async function getLeads(): Promise<Lead[]> {
  const { data, error } = await getSupabase()
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch leads:", error.message);
    return [];
  }

  return (data as LeadRow[]).map(rowToLead);
}

export async function addLead(lead: Lead): Promise<Lead> {
  const row = {
    id: lead.id,
    type: lead.type,
    name: lead.name,
    phone: lead.phone,
    business_name: lead.type === "vendor" ? lead.businessName : null,
    category: lead.type === "vendor" ? lead.category : null,
    instagram: lead.type === "vendor" ? lead.instagram : null,
    area: lead.area,
    events_per_month: lead.type === "vendor" ? lead.eventsPerMonth : null,
    price_range: lead.type === "vendor" ? lead.priceRange : null,
    challenge: lead.type === "vendor" ? lead.challenge : null,
    apartment_name: lead.type === "society" ? lead.apartmentName : null,
    event_type: lead.type === "society" ? lead.eventType : null,
    event_date: lead.type === "society" ? lead.eventDate : null,
    stall_count: lead.type === "society" ? lead.stallCount : null,
    footfall: lead.type === "society" ? lead.footfall : null,
    budget: lead.type === "society" ? lead.budget : null,
    current_method: lead.type === "society" ? lead.currentMethod : null,
    status: lead.status,
    notes: lead.notes,
    source: lead.source,
    created_at: lead.createdAt,
  };

  const { error } = await getSupabase().from("leads").insert(row);

  if (error) {
    console.error("Failed to add lead:", error.message);
  }

  return lead;
}

export async function updateLeadStatus(
  id: string,
  status: Lead["status"],
  notes?: string
): Promise<Lead | null> {
  const updateData: Record<string, string> = { status };
  if (notes !== undefined) updateData.notes = notes;

  const { data, error } = await getSupabase()
    .from("leads")
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error || !data) {
    console.error("Failed to update lead:", error?.message);
    return null;
  }

  return rowToLead(data as LeadRow);
}
