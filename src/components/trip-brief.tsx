import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Download, MessageCircle, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { briefMessage, briefRows, briefSchema, eagleContact, needsEndDate, services, whatsappLink, type TripBrief } from "@/lib/eagle";

export function ServiceSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <Select value={value} onValueChange={onChange}><SelectTrigger aria-label="What do you need help with?"><SelectValue /></SelectTrigger><SelectContent>{services.map(({ name }) => <SelectItem key={name} value={name}>{name}</SelectItem>)}<SelectItem value="Multiple services">Multiple services</SelectItem></SelectContent></Select>;
}

export function TripBriefDialog({ open, onOpenChange, brief, onChange }: { open: boolean; onOpenChange: (open: boolean) => void; brief: TripBrief; onChange: (brief: TripBrief) => void }) {
  const [step, setStep] = useState<"details" | "review" | "prepared">("details");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const has = (service: TripBrief["services"][number]) => brief.services.includes(service);
  const update = <K extends keyof TripBrief>(key: K, value: TripBrief[K]) => onChange({ ...brief, [key]: value });
  const field = (key: keyof TripBrief, label: string, placeholder = "", type = "text") => <label className="brief-field" key={key}>{label}<Input aria-label={label} type={type} value={String(brief[key])} placeholder={placeholder} maxLength={key === "notes" ? 1000 : key === "email" ? 255 : 150} onChange={(event) => update(key, event.target.value as never)} aria-invalid={Boolean(errors[key])} />{errors[key] && <span className="field-error">{errors[key]}</span>}</label>;
  const longField = (key: "notes" | "interests" | "preparation" | "accommodation" | "transport", label: string, placeholder: string) => <label className="brief-field wide">{label}<Textarea aria-label={label} value={brief[key]} maxLength={key === "notes" ? 1000 : 500} placeholder={placeholder} onChange={(event) => update(key, event.target.value)} /></label>;
  const link = whatsappLink(brief, eagleContact.whatsapp);
  const download = () => {
    const url = URL.createObjectURL(new Blob([briefMessage(brief)], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "eagle-trip-brief.txt"; anchor.click(); URL.revokeObjectURL(url);
  };
  return <Dialog open={open} onOpenChange={(value) => { onOpenChange(value); if (!value) { setStep("details"); setErrors({}); setCopied(false); } }}><DialogContent className="brief-dialog">
    <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>
    <DialogTitle>{step === "details" ? "A little more about your trip" : step === "review" ? "Review your trip brief" : "Your trip brief has been prepared."}</DialogTitle>
    <DialogDescription>{step === "details" ? "Share what you know. Leave uncertain details for your conversation with an advisor." : step === "review" ? "Check the details before continuing. This is a trip inquiry, not a booking." : "Continue through the available contact channel or contact Eagle Travel directly to complete the conversation."}</DialogDescription>
    <div className="brief-progress" aria-label="Trip brief progress"><span className={step === "details" ? "current" : ""}>01 Details</span><span className={step === "review" ? "current" : ""}>02 Review</span><span className={step === "prepared" ? "current" : ""}>03 Continue</span></div>
    {step === "details" ? <form onSubmit={(event) => {
      event.preventDefault(); const parsed = briefSchema.safeParse(brief);
      if (!parsed.success) { const next: Record<string, string> = {}; parsed.error.issues.forEach((issue) => { const key = String(issue.path[0]); next[key] ??= issue.message; }); setErrors(next); return; }
      onChange(parsed.data); setErrors({}); setStep("review");
    }} noValidate>
      <fieldset className="brief-services"><legend>What do you need help with?</legend>{services.map(({ name }) => <Button key={name} type="button" variant={has(name) ? "default" : "outline"} aria-pressed={has(name)} onClick={() => update("services", has(name) ? brief.services.filter((service) => service !== name) : [...brief.services, name])}>{has(name) && <Check />}{name}</Button>)}{errors["services"] && <p className="field-error">{errors["services"]}</p>}</fieldset>
      <div className="brief-grid">
        {has("Flights") && field("origin", "Departure location", "City or airport")}
        {field("destination", has("Visa assistance") ? "Destination country or region" : "Destination", "Where would you like to go?")}
        {has("Flights") && <label className="brief-field">Journey type<Select value={brief.journey} onValueChange={(value) => update("journey", value === "One-way" ? "One-way" : "Return")}><SelectTrigger aria-label="Journey type"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Return">Return</SelectItem><SelectItem value="One-way">One-way</SelectItem></SelectContent></Select></label>}
        {field("period", "Travel period or flexibility", "e.g. March, dates flexible")}
        {(has("Flights") || has("Hotels") || has("Car rental") || has("Tours")) && field("start", has("Hotels") ? "Check-in / start date" : "Departure / start date", "", "date")}
        {needsEndDate(brief) && field("end", has("Hotels") ? "Check-out / return date" : "Return date", "", "date")}
        <div className="brief-field"><span>Number of travelers</span><div className="traveler-control"><Button type="button" variant="outline" size="icon" aria-label="Remove traveler" disabled={brief.travelers <= 1} onClick={() => update("travelers", brief.travelers - 1)}><Minus /></Button><output>{brief.travelers}</output><Button type="button" variant="outline" size="icon" aria-label="Add traveler" onClick={() => update("travelers", brief.travelers + 1)}><Plus /></Button></div></div>
        {has("Visa assistance") && <>{field("purpose", "Travel purpose", "Tourism, business, family visit…")}{longField("preparation", "Application preparation", "What guidance do you need? Do not include passport numbers or identity documents.")}</>}
        {has("Tours") && longField("interests", "Interests", "Nature, culture, a quieter pace…")}
        {(has("Tours") || has("Hotels")) && longField("accommodation", "Accommodation requirements", "Room preferences, number of rooms, accessibility needs…")}
        {has("Car rental") && field("pickup", "Pickup location", "City or meeting point")}
        {(has("Tours") || has("Car rental")) && longField("transport", "Transport requirements", "Vehicle size, luggage space, transport needs…")}
        {longField("notes", has("Flights") ? "Baggage, seating or other requirements" : "Additional requirements", "Anything else you would like us to know? No passport or payment details.")}
      </div>
      <h3 className="brief-subheading">How can an advisor reach you?</h3><div className="brief-grid">{field("name", "Your name")}{field("phone", "Phone number", "Include your country code", "tel")}{field("email", "Email address", "", "email")}</div>
      <p className="brief-note">Provide a phone number or email. Do not include identity documents or payment details.</p>
      <div className="brief-actions"><Button type="submit">Review your trip brief <ArrowRight /></Button></div>
    </form> : <>
      <dl className="review-summary">{briefRows(brief).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      {step === "review" ? <div className="brief-actions"><Button variant="outline" onClick={() => setStep("details")}><ArrowLeft />Edit trip details</Button><Button onClick={() => setStep("prepared")}>Prepare trip brief <ArrowRight /></Button>{link && <Button variant="outline" asChild><a href={link} target="_blank" rel="noreferrer"><MessageCircle />Continue on WhatsApp</a></Button>}</div> : <>
        <div className="prepared-note"><Check /><p>Your details are ready, but have not been sent to Eagle. This is not a confirmed booking or payment.</p></div>
        <div className="brief-actions">{link && <Button asChild><a href={link} target="_blank" rel="noreferrer"><MessageCircle />Continue on WhatsApp</a></Button>}{eagleContact.email && <Button asChild><a href={`mailto:${eagleContact.email}?subject=${encodeURIComponent("My Eagle trip brief")}&body=${encodeURIComponent(briefMessage(brief))}`}>Continue by email <ArrowRight /></a></Button>}<Button variant="outline" onClick={download}><Download />Save trip brief</Button><Button variant="outline" onClick={async () => { try { await navigator.clipboard.writeText(briefMessage(brief)); setCopied(true); } catch { setCopied(false); setErrors({ copy: "Copy is unavailable. Save your trip brief instead." }); } }}>{copied ? <Check /> : <Copy />}{copied ? "Copied" : "Copy details"}</Button><Button variant="ghost" onClick={() => setStep("details")}><ArrowLeft />Edit details</Button></div>{errors["copy"] && <p role="alert" className="field-error">{errors["copy"]}</p>}
      </>}
    </>}
  </DialogContent></Dialog>;
}