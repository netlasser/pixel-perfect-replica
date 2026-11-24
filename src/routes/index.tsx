import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, BedDouble, CarFront, Compass, MapPin, Minus, Plane, Plus, ShieldCheck, FileCheck2 } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EagleShell } from "@/components/eagle-shell";
import { ServiceSelect, TripBriefDialog } from "@/components/trip-brief";
import { initialBrief, processSteps, services, serviceNames, type TripBrief } from "@/lib/eagle";
import landscape from "@/assets/east-african-highlands.png.asset.json";

export const Route = createFileRoute("/")({
  validateSearch: z.object({ brief: z.boolean().optional(), service: z.enum(["Flights", "Visa assistance", "Tours", "Hotels", "Car rental"]).optional(), destination: z.string().max(150).optional() }),
  head: () => ({ meta: [
    { title: "Eagle Travel and Tour — From question to departure" },
    { name: "description", content: "Share your trip details once. Eagle Travel and Tour helps plan flights, visa assistance, tours, hotels and car rental across East Africa and beyond." },
    { property: "og:title", content: "Eagle Travel and Tour — From question to departure" },
    { property: "og:description", content: "Clear travel guidance and a guided trip brief, from your first question to your next departure." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const serviceIcons = [Plane, FileCheck2, Compass, BedDouble, CarFront];
function Index() {
  const search = Route.useSearch();
  const [brief, setBrief] = useState<TripBrief>(initialBrief);
  const [service, setService] = useState("Flights");
  const [open, setOpen] = useState(false);
  const intakeRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (search.service || search.destination) setBrief((previous) => ({ ...previous, services: search.service ? [search.service] : previous.services, destination: search.destination ?? previous.destination }));
    if (search.service) setService(search.service);
    if (search.brief) setOpen(true);
  }, [search.brief, search.service, search.destination]);
  const start = () => { intakeRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "center" }); intakeRef.current?.querySelector<HTMLInputElement>('input[aria-label="Where are you going?"]')?.focus({ preventScroll: true }); };
  return <EagleShell onStart={start}>
    <main>
      <section className="eagle-hero page-width">
        <div className="hero-heading"><div><p className="eyebrow"><span className="gold-rule" />TRAVEL PLANNING · ETHIOPIA · ERITREA · UGANDA</p><h1>From your first question<br />to your next <em>departure.</em></h1></div><div className="hero-intro"><p>Eagle Travel and Tour helps you organize flights, visa assistance, tours, hotels and car rental with clear guidance and a direct human contact.</p><p className="hero-secondary-copy">Even if your plan is still taking shape, we’ll help you find the next practical step.</p><Button variant="link" asChild><Link to="/contact">Talk to a travel advisor <ArrowUpRight /></Link></Button></div></div>
        <div className="intake-heading"><h2>Start with the basics</h2><span>Share what you know. You don’t need every detail ready.</span></div>
        <form ref={intakeRef} className="eagle-intake" onSubmit={(event) => { event.preventDefault(); setOpen(true); }}>
          <label className="intake-cell"><span>What do you need help with?</span><ServiceSelect value={service} onChange={(value) => { setService(value); setBrief({ ...brief, services: value === "Multiple services" ? [...serviceNames] : serviceNames.filter((name) => name === value) }); }} /></label>
          <label className="intake-cell"><span>Where are you going?</span><div className="intake-input"><MapPin /><Input aria-label="Where are you going?" placeholder="Destination or region" maxLength={150} value={brief.destination} onChange={(event) => setBrief({ ...brief, destination: event.target.value })} /></div></label>
          <label className="intake-cell"><span>When are you planning to travel?</span><Input aria-label="When are you planning to travel?" placeholder="Dates or a flexible period" maxLength={120} value={brief.period} onChange={(event) => setBrief({ ...brief, period: event.target.value })} /></label>
          <div className="intake-cell"><span>How many travelers?</span><div className="intake-travelers"><Button type="button" variant="ghost" size="icon" aria-label="Remove traveler" disabled={brief.travelers <= 1} onClick={() => setBrief({ ...brief, travelers: brief.travelers - 1 })}><Minus /></Button><output>{brief.travelers}</output><Button type="button" variant="ghost" size="icon" aria-label="Add traveler" onClick={() => setBrief({ ...brief, travelers: brief.travelers + 1 })}><Plus /></Button></div></div>
          <Button type="submit" className="intake-submit"><span>Continue to<br />trip brief</span><ArrowRight /></Button>
        </form>
        <figure className="eagle-landscape"><img src={landscape.url} alt="An editorial illustration of green East African highlands, with a winding road through a broad mountain valley." fetchPriority="high" /><figcaption><span className="landscape-label">A journey worth planning.</span><span className="landscape-detail">EAST AFRICA & BEYOND <ArrowUpRight /></span></figcaption></figure>
        <div className="image-footnote"><span>Thoughtful planning. Human connection.</span><span>FLIGHTS · VISAS · TOURS · STAYS · TRANSPORT</span></div>
      </section>
      <section className="process-section page-width"><div className="section-heading"><div><p className="eyebrow">HOW IT WORKS</p><h2>A clear path from<br />question to journey</h2></div><p>Tell us once.<br />We’ll help organize the journey.</p></div><div className="process-grid">{processSteps.map(([title, description], index) => <article key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="service-section"><div className="page-width"><div className="section-heading"><div><p className="eyebrow">THE PRACTICAL PARTS, TAKEN CARE OF</p><h2>One journey. The help you need.</h2></div><Button variant="link" asChild><Link to="/services">Explore our services <ArrowUpRight /></Link></Button></div><div className="service-grid">{services.map(({ name, description }, index) => { const Icon = serviceIcons[index] ?? Compass; return <article key={name}><Icon /><h3>{name}</h3><p>{description}</p><Button variant="link" asChild><Link to="/" search={{ brief: true, service: name }}>Plan with us <ArrowUpRight /></Link></Button></article>; })}</div></div></section>
      <section className="markets-section page-width"><div><p className="eyebrow">CONNECTED TO EAST AFRICA</p><h2>Close to home.<br />Open to the world.</h2><p>For travelers connected to Ethiopia, Eritrea and Uganda—and journeys that take you further.</p><Button variant="link" asChild><Link to="/destinations">Discuss your destination <ArrowUpRight /></Link></Button></div><div className="market-list">{[["Ethiopia", "Highland landscapes and a rich cultural heritage."], ["Eritrea", "Red Sea shores and distinctive urban architecture."], ["Uganda", "Lakes, green landscapes and diverse wildlife."]].map(([name, description], index) => <div key={name}><span className="market-number">0{index + 1}</span><div><h3>{name}</h3><p>{description}</p></div><Button variant="ghost" size="icon" aria-label={`Ask about ${name}`} asChild><Link to="/" search={{ brief: true, destination: name }}><ArrowUpRight /></Link></Button></div>)}</div></section>
      <section className="trust-section"><div className="page-width trust-inner"><ShieldCheck /><div><p className="eyebrow">REAL PEOPLE. CLEAR GUIDANCE.</p><h2>Clear advice, practical next steps</h2><p>You speak with an advisor who explains your options in plain language. We are clear about what we can arrange—and that visa decisions rest solely with the relevant authorities.</p></div><Button onClick={start}>Start your trip brief <ArrowUpRight /></Button></div></section>
    </main>
    <TripBriefDialog open={open} onOpenChange={setOpen} brief={brief} onChange={setBrief} />
  </EagleShell>;
}
