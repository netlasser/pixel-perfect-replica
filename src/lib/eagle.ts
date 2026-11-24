import { z } from "zod";

// Add only owner-approved business details here; an empty channel is never a delivery destination.
export const eagleContact: { whatsapp: string; phone: string; email: string; offices: string[] } = {
  whatsapp: "", phone: "", email: "", offices: [],
};

export const services = [
  { name: "Flights", description: "Route options and fare guidance for your dates.", icon: "plane" },
  { name: "Visa assistance", description: "Guidance on organizing your application file. Final decisions remain with the relevant authorities.", icon: "passport" },
  { name: "Tours", description: "Travel experiences planned around your destination, dates and interests.", icon: "compass" },
  { name: "Hotels", description: "Accommodation options that fit your destination and stay.", icon: "bed" },
  { name: "Car rental", description: "Ground transport for the practical parts of your itinerary.", icon: "car" },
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

export function briefRows(brief: TripBrief): [string, string][] {
  const rows: [string, string][] = [["Services", brief.services.join(", ")], ["Destination", brief.destination]];
  if (brief.services.includes("Flights")) rows.push(["From", brief.origin || "To be discussed"], ["Journey", brief.journey]);
  rows.push(["Travel period", [brief.start, needsEndDate(brief) ? brief.end : ""].filter(Boolean).join(" – ") || brief.period || "Dates to be discussed"], ["Travelers", String(brief.travelers)]);
  if (brief.period && brief.start) rows.push(["Date flexibility", brief.period]);
  if (brief.services.includes("Visa assistance")) rows.push(["Travel purpose", brief.purpose || "To be discussed"], ["Visa preparation", brief.preparation || "To be discussed"]);
  if (brief.services.includes("Tours")) rows.push(["Interests", brief.interests || "To be discussed"]);
  if (brief.services.includes("Tours") || brief.services.includes("Hotels")) rows.push(["Accommodation", brief.accommodation || "To be discussed"]);
  if (brief.services.includes("Car rental")) rows.push(["Pickup location", brief.pickup || "To be discussed"]);
  if (brief.services.includes("Car rental") || brief.services.includes("Tours")) rows.push(["Transport needs", brief.transport || "To be discussed"]);
  if (brief.notes) rows.push(["Additional requirements", brief.notes]);
  rows.push(["Name", brief.name]);
  if (brief.phone) rows.push(["Phone", brief.phone]);
  if (brief.email) rows.push(["Email", brief.email]);
  return rows;
}

export function briefMessage(brief: TripBrief) {
  return `Hello Eagle Travel. I would like help with this trip.\n\n${briefRows(brief).map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nThis is a trip inquiry, not a confirmed booking.`;
}
export function whatsappLink(brief: TripBrief, number: string) {
  const parsed = briefSchema.safeParse(brief);
  const digits = number.replace(/[+\s()-]/g, "");
  if (!parsed.success || !/^\d{7,15}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(briefMessage(parsed.data))}`;
}

export const processSteps = [
  ["Tell us about your journey", "Share your destination, dates, travelers and the help you need."],
  ["Review the details", "Check the trip brief before sending it."],
  ["Receive suitable options", "An Eagle advisor reviews the request and discusses practical options."],
  ["Continue toward purchase", "Choose an option, confirm the next step and complete the approved payment process when applicable."],
] as const;