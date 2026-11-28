import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Download, MessageCircle, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/components/language-provider";
import { briefMessage, briefRows, briefSchema, eagleContact, needsEndDate, services, translateBriefError, whatsappLink, type TripBrief } from "@/lib/eagle";

export function ServiceSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { copy } = useLanguage();
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={copy.brief.help}><SelectValue /></SelectTrigger>
      <SelectContent>
        {services.map(({ name }) => <SelectItem key={name} value={name}>{copy.services[name]}</SelectItem>)}
        <SelectItem value="Multiple services">{copy.brief.multiple}</SelectItem>
      </SelectContent>
    </Select>
  );
}

export function TripBriefDialog({ open, onOpenChange, brief, onChange }: { open: boolean; onOpenChange: (open: boolean) => void; brief: TripBrief; onChange: (brief: TripBrief) => void }) {
  const { copy } = useLanguage();
  const [step, setStep] = useState<"details" | "review" | "prepared">("details");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const has = (service: TripBrief["services"][number]) => brief.services.includes(service);
  const update = <K extends keyof TripBrief>(key: K, value: TripBrief[K]) => onChange({ ...brief, [key]: value });
  const errorText = (message: string) => message === "copyUnavailable" ? copy.brief.copyError : translateBriefError(message, copy);
  const field = (key: keyof TripBrief, label: string, placeholder = "", type = "text") => {
    const error = errors[key];
    return (
      <label className="brief-field" key={key}>
        {label}
        <Input aria-label={label} type={type} value={String(brief[key])} placeholder={placeholder} maxLength={key === "notes" ? 1000 : key === "email" ? 255 : 150} onChange={(event) => update(key, event.target.value as never)} aria-invalid={Boolean(error)} />
        {error && <span className="field-error">{errorText(error)}</span>}
      </label>
    );
  };
  const longField = (key: "notes" | "interests" | "preparation" | "accommodation" | "transport", label: string, placeholder: string) => (
    <label className="brief-field wide">
      {label}
      <Textarea aria-label={label} value={brief[key]} maxLength={key === "notes" ? 1000 : 500} placeholder={placeholder} onChange={(event) => update(key, event.target.value)} />
    </label>
  );
  const link = whatsappLink(brief, eagleContact.whatsapp, copy);
  const download = () => {
    const url = URL.createObjectURL(new Blob([briefMessage(brief, copy)], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "eagle-trip-brief.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={open} onOpenChange={(value) => { onOpenChange(value); if (!value) { setStep("details"); setErrors({}); setCopied(false); } }}>
      <DialogContent className="brief-dialog">
        <span className="eyebrow">{copy.brief.eyebrow}</span>
        <DialogTitle>{step === "details" ? copy.brief.detailsTitle : step === "review" ? copy.brief.reviewTitle : copy.brief.preparedTitle}</DialogTitle>
        <DialogDescription>{step === "details" ? copy.brief.detailsDescription : step === "review" ? copy.brief.reviewDescription : copy.brief.preparedDescription}</DialogDescription>
        <div className="brief-progress" aria-label={copy.brief.progressLabel}>
          <span className={step === "details" ? "current" : ""}>{copy.brief.detailsStep}</span>
          <span className={step === "review" ? "current" : ""}>{copy.brief.reviewStep}</span>
          <span className={step === "prepared" ? "current" : ""}>{copy.brief.continueStep}</span>
        </div>
        {step === "details" ? (
          <form onSubmit={(event) => {
            event.preventDefault();
            const parsed = briefSchema.safeParse(brief);
            if (!parsed.success) {
              const next: Record<string, string> = {};
              parsed.error.issues.forEach((issue) => { const key = String(issue.path[0]); next[key] ??= issue.message; });
              setErrors(next);
              return;
            }
            onChange(parsed.data);
            setErrors({});
            setStep("review");
          }} noValidate>
            <fieldset className="brief-services">
              <legend>{copy.brief.help}</legend>
              {services.map(({ name }) => (
                <Button key={name} type="button" variant={has(name) ? "default" : "outline"} aria-pressed={has(name)} onClick={() => update("services", has(name) ? brief.services.filter((service) => service !== name) : [...brief.services, name])}>
                  {has(name) && <Check />}{copy.services[name]}
                </Button>
              ))}
              {errors["services"] && <p className="field-error">{errorText(errors["services"])}</p>}
            </fieldset>
            <div className="brief-grid">
              {has("Flights") && field("origin", copy.brief.origin, copy.brief.originPlaceholder)}
              {field("destination", has("Visa assistance") ? copy.brief.destinationRegion : copy.brief.destination, copy.brief.destinationPlaceholder)}
              {has("Flights") && (
                <label className="brief-field">
                  {copy.brief.journeyType}
                  <Select value={brief.journey} onValueChange={(value) => update("journey", value === "One-way" ? "One-way" : "Return")}>
                    <SelectTrigger aria-label={copy.brief.journeyType}><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="Return">{copy.brief.journey.Return}</SelectItem><SelectItem value="One-way">{copy.brief.journey["One-way"]}</SelectItem></SelectContent>
                  </Select>
                </label>
              )}
              {field("period", copy.brief.period, copy.brief.periodPlaceholder)}
              {(has("Flights") || has("Hotels") || has("Car rental") || has("Tours")) && field("start", has("Hotels") ? copy.brief.checkinStart : copy.brief.departureStart, "", "date")}
              {needsEndDate(brief) && field("end", has("Hotels") ? copy.brief.checkoutEnd : copy.brief.returnDate, "", "date")}
              <div className="brief-field">
                <span>{copy.brief.travelers}</span>
                <div className="traveler-control">
                  <Button type="button" variant="outline" size="icon" aria-label={copy.brief.removeTraveler} disabled={brief.travelers <= 1} onClick={() => update("travelers", brief.travelers - 1)}><Minus /></Button>
                  <output aria-label={`${brief.travelers} ${copy.brief.rows.travelers}`}>{brief.travelers}</output>
                  <Button type="button" variant="outline" size="icon" aria-label={copy.brief.addTraveler} onClick={() => update("travelers", brief.travelers + 1)}><Plus /></Button>
                </div>
              </div>
              {has("Visa assistance") && <>{field("purpose", copy.brief.purpose, copy.brief.purposePlaceholder)}{longField("preparation", copy.brief.preparation, copy.brief.preparationPlaceholder)}</>}
              {has("Tours") && longField("interests", copy.brief.interests, copy.brief.interestsPlaceholder)}
              {(has("Tours") || has("Hotels")) && longField("accommodation", copy.brief.accommodation, copy.brief.accommodationPlaceholder)}
              {has("Car rental") && field("pickup", copy.brief.pickup, copy.brief.pickupPlaceholder)}
              {(has("Tours") || has("Car rental")) && longField("transport", copy.brief.transport, copy.brief.transportPlaceholder)}
              {longField("notes", has("Flights") ? copy.brief.flightNotes : copy.brief.additionalNotes, copy.brief.notesPlaceholder)}
            </div>
            <h3 className="brief-subheading">{copy.brief.contactHeading}</h3>
            <div className="brief-grid">
              {field("name", copy.brief.name)}
              {field("phone", copy.brief.phone, copy.brief.phonePlaceholder, "tel")}
              {field("email", copy.brief.email, "", "email")}
            </div>
            <p className="brief-note">{copy.brief.contactNote}</p>
            <div className="brief-actions"><Button type="submit">{copy.brief.reviewButton} <ArrowRight /></Button></div>
          </form>
        ) : (
          <>
            <dl className="review-summary">{briefRows(brief, copy).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            {step === "review" ? (
              <div className="brief-actions">
                <Button variant="outline" onClick={() => setStep("details")}><ArrowLeft />{copy.brief.editTrip}</Button>
                <Button onClick={() => setStep("prepared")}>{copy.brief.prepare} <ArrowRight /></Button>
                {link && <Button variant="outline" asChild><a href={link} target="_blank" rel="noreferrer"><MessageCircle />{copy.brief.whatsapp}</a></Button>}
              </div>
            ) : (
              <>
                <div className="prepared-note"><Check /><p>{copy.brief.preparedNote}</p></div>
                <div className="brief-actions">
                  {link && <Button asChild><a href={link} target="_blank" rel="noreferrer"><MessageCircle />{copy.brief.whatsapp}</a></Button>}
                  {eagleContact.email && <Button asChild><a href={`mailto:${eagleContact.email}?subject=${encodeURIComponent(copy.brief.emailSubject)}&body=${encodeURIComponent(briefMessage(brief, copy))}`}>{copy.brief.continueEmail} <ArrowRight /></a></Button>}
                  <Button variant="outline" onClick={download}><Download />{copy.brief.save}</Button>
                  <Button variant="outline" onClick={async () => {
                    try { await navigator.clipboard.writeText(briefMessage(brief, copy)); setCopied(true); }
                    catch { setCopied(false); setErrors({ copy: "copyUnavailable" }); }
                  }}>{copied ? <Check /> : <Copy />}{copied ? copy.brief.copied : copy.brief.copy}</Button>
                  <Button variant="ghost" onClick={() => setStep("details")}><ArrowLeft />{copy.brief.editDetails}</Button>
                </div>
                {errors["copy"] && <p role="alert" className="field-error">{errorText(errors["copy"])}</p>}
              </>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
