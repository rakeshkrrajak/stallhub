import { promises as fs } from "fs";
import path from "path";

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

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // directory already exists
  }
}

export async function getLeads(): Promise<Lead[]> {
  await ensureDataDir();
  try {
    const data = await fs.readFile(LEADS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function addLead(lead: Lead): Promise<Lead> {
  const leads = await getLeads();
  leads.push(lead);
  await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2));
  return lead;
}

export async function updateLeadStatus(
  id: string,
  status: Lead["status"],
  notes?: string
): Promise<Lead | null> {
  const leads = await getLeads();
  const index = leads.findIndex((l) => l.id === id);
  if (index === -1) return null;
  leads[index].status = status;
  if (notes !== undefined) leads[index].notes = notes;
  await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2));
  return leads[index];
}
