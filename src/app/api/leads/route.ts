import { cookies } from "next/headers";
import { addLead, getLeads, updateLeadStatus } from "@/lib/leads-store";
import type { VendorLead, SocietyLead } from "@/lib/leads-store";

export const dynamic = "force-dynamic";

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");
  return !!token?.value;
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const leads = await getLeads();
  return Response.json(leads);
}

export async function POST(request: Request) {
  const body = await request.json();
  const id = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const createdAt = new Date().toISOString();

  let lead;
  if (body.type === "vendor") {
    lead: lead = {
      id,
      type: "vendor",
      name: body.name || "",
      phone: body.phone || "",
      businessName: body.businessName || "",
      category: body.category || "",
      instagram: body.instagram || "",
      area: body.area || "",
      eventsPerMonth: body.eventsPerMonth || "",
      priceRange: body.priceRange || "",
      challenge: body.challenge || "",
      status: "new",
      notes: "",
      source: body.source || "website",
      createdAt,
    } satisfies VendorLead;
  } else {
    lead = {
      id,
      type: "society",
      name: body.name || "",
      phone: body.phone || "",
      apartmentName: body.apartmentName || "",
      area: body.area || "",
      eventType: body.eventType || "",
      eventDate: body.eventDate || "",
      stallCount: body.stallCount || "",
      footfall: body.footfall || "",
      budget: body.budget || "",
      currentMethod: body.currentMethod || "",
      status: "new",
      notes: "",
      source: body.source || "website",
      createdAt,
    } satisfies SocietyLead;
  }

  const saved = await addLead(lead);
  return Response.json(saved, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!(await isAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { id, status, notes } = body;

  if (!id || !status) {
    return Response.json({ error: "id and status required" }, { status: 400 });
  }

  const updated = await updateLeadStatus(id, status, notes);
  if (!updated) {
    return Response.json({ error: "Lead not found" }, { status: 404 });
  }

  return Response.json(updated);
}
