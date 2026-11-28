import { z } from "zod";
import { translations, type SiteCopy } from "@/lib/i18n";

// Add only owner-approved business details here; an empty channel is never a delivery destination.
export const eagleContact: { whatsapp: string; phone: string; email: string; offices: string[] } = {
  whatsapp: "", phone: "", email: "", offices: [],
};

export const services = [
  { name: "Flights", icon: "plane" },
  { name: "Visa assistance", icon: "passport" },
  { name: "Tours", icon: "compass" },
  { name: "Hotels", icon: "bed" },
  { name: "Car rental", icon: "car" },
] as const;
export type Service = (typeof services)[number]["name"];
export const serviceNames = services.map((service) => service.name);

export const briefSchema = z.object({
  services: z.array(z.enum(["Flights", "Visa assistance", "Tours", "Hotels", "Car rental"])).min(1, "Choose at least one service."),
  destination: z.string().trim().min(1, "Add a destination or a region you are considering.").max(150),
  period: z.string().trim().max(120),
  travelers: z.number().int().min(1, "Add at least one traveler."),
  origin: z.string().trim().max(150),
  journey: z.enum(["Return", "One-way"]),
  start: z.string().max(10),
  end: z.string().max(10),
  purpose: z.string().trim().max(200),
  preparation: z.string().trim().max(500),
  interests: z.string().trim().max(500),
  accommodation: z.string().trim().max(500),
  pickup: z.string().trim().max(150),
  transport: z.string().trim().max(500),
  notes: z.string().trim().max(1000),
  name: z.string().trim().min(1, "Add your name.").max(100),
  phone: z.string().trim().max(40).refine((value) => !value || /^[+\d\s().-]{5,40}$/.test(value), "Check your phone number."),
  email: z.union([z.literal(""), z.email("Check your email address.")]).pipe(z.string().max(255)),
}).superRefine((brief, context) => {
  if (!brief.phone && !brief.email) context.addIssue({ code: "custom", path: ["phone"], message: "Add a phone number or email so an advisor can contact you." });
  if (brief.start && brief.end && needsEndDate(brief) && brief.end < brief.start) context.addIssue({ code: "custom", path: ["end"], message: "The return or check-out date cannot be before your start date." });
});

export type TripBrief = z.infer<typeof briefSchema>;
export function needsEndDate(brief: Pick<TripBrief, "services" | "journey">) {
  return brief.services.includes("Hotels") || brief.services.includes("Car rental") || (brief.services.includes("Flights") && brief.journey === "Return");
}
export const initialBrief: TripBrief = {
  services: ["Flights"], destination: "", period: "", travelers: 1, origin: "", journey: "Return",
  start: "", end: "", purpose: "", preparation: "", interests: "", accommodation: "", pickup: "", transport: "", notes: "", name: "", phone: "", email: "",
};

export function briefRows(brief: TripBrief, copy: SiteCopy = translations.en): [string, string][] {
  const text = copy.brief;
  const localizedServices = brief.services.map((service) => copy.services[service]).join("، ");
  const rows: [string, string][] = [[text.rows.services, localizedServices], [text.rows.destination, brief.destination]];
  if (brief.services.includes("Flights")) rows.push([text.rows.from, brief.origin || text.toDiscuss], [text.rows.journey, text.journey[brief.journey]]);
  rows.push(
    [text.rows.period, [brief.start, needsEndDate(brief) ? brief.end : ""].filter(Boolean).join(" – ") || brief.period || text.datesToDiscuss],
    [text.rows.travelers, String(brief.travelers)],
  );
  if (brief.period && brief.start) rows.push([text.rows.flexibility, brief.period]);
  if (brief.services.includes("Visa assistance")) rows.push([text.rows.purpose, brief.purpose || text.toDiscuss], [text.rows.preparation, brief.preparation || text.toDiscuss]);
  if (brief.services.includes("Tours")) rows.push([text.rows.interests, brief.interests || text.toDiscuss]);
  if (brief.services.includes("Tours") || brief.services.includes("Hotels")) rows.push([text.rows.accommodation, brief.accommodation || text.toDiscuss]);
  if (brief.services.includes("Car rental")) rows.push([text.rows.pickup, brief.pickup || text.toDiscuss]);
  if (brief.services.includes("Car rental") || brief.services.includes("Tours")) rows.push([text.rows.transport, brief.transport || text.toDiscuss]);
  if (brief.notes) rows.push([text.rows.notes, brief.notes]);
  rows.push([text.rows.name, brief.name]);
  if (brief.phone) rows.push([text.rows.phone, brief.phone]);
  if (brief.email) rows.push([text.rows.email, brief.email]);
  return rows;
}

export function briefMessage(brief: TripBrief, copy: SiteCopy = translations.en) {
  return `${copy.brief.greeting}\n\n${briefRows(brief, copy).map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${copy.brief.inquiry}`;
}
export function whatsappLink(brief: TripBrief, number: string, copy: SiteCopy = translations.en) {
  const parsed = briefSchema.safeParse(brief);
  const digits = number.replace(/[+\s()-]/g, "");
  if (!parsed.success || !/^\d{7,15}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(briefMessage(parsed.data, copy))}`;
}

export function translateBriefError(message: string, copy: SiteCopy) {
  return copy.brief.validation[message as keyof SiteCopy["brief"]["validation"]] ?? message;
}
