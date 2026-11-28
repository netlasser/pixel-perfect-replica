import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CarFront,
  Compass,
  FileCheck2,
  ListChecks,
  MapPin,
  MessageSquareText,
  Minus,
  Plane,
  Plus,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EagleShell } from "@/components/eagle-shell";
import { TripBriefDialog } from "@/components/trip-brief";
import { useLanguage } from "@/components/language-provider";
import { useLocalizedMetadata } from "@/components/localized-metadata";
import { initialBrief, services, type TripBrief } from "@/lib/eagle";
import heroImage from "@/assets/hero-departure.jpg.asset.json";
import dubaiImage from "@/assets/dest-dubai.jpg.asset.json";
import istanbulImage from "@/assets/dest-istanbul.jpg.asset.json";
import nairobiImage from "@/assets/dest-nairobi.jpg.asset.json";
import cairoImage from "@/assets/dest-cairo.jpg.asset.json";
import londonImage from "@/assets/dest-london.jpg.asset.json";
import parisImage from "@/assets/dest-paris.jpg.asset.json";

export const Route = createFileRoute("/")({
  validateSearch: z.object({
    brief: z.boolean().optional(),
    service: z.enum(["Flights", "Visa assistance", "Tours", "Hotels", "Car rental"]).optional(),
    destination: z.string().max(150).optional(),
  }),
  head: () => ({
    meta: [
      { title: "Eagle Travel and Tour — Where to next?" },
      { name: "description", content: "Plan flights, visa assistance, tours, hotels and car rental with Eagle Travel and Tour. Tell us where you want to go and review your options with our team." },
      { property: "og:title", content: "Eagle Travel and Tour — Where to next?" },
      { property: "og:description", content: "One trip brief for flights, visas, tours, stays and transport, with clear guidance from our team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const serviceIcons = [Plane, FileCheck2, Compass, BedDouble, CarFront];
const reasonIcons = [MessageSquareText, ListChecks, Workflow, ShieldCheck];
const tabs = ["Flights", "Visa", "Tours", "Other"] as const;
type RequestTab = (typeof tabs)[number];
const tabServices = {
  Flights: ["Flights"],
  Visa: ["Visa assistance"],
  Tours: ["Tours"],
  Other: ["Hotels", "Car rental"],
} as const;

const destinations = [
  { key: "dubai", code: "DXB", image: dubaiImage },
  { key: "istanbul", code: "IST", image: istanbulImage },
  { key: "nairobi", code: "NBO", image: nairobiImage },
  { key: "cairo", code: "CAI", image: cairoImage },
  { key: "london", code: "LHR", image: londonImage },
  { key: "paris", code: "CDG", image: parisImage },
] as const;

function tabForService(service: "Flights" | "Visa assistance" | "Tours" | "Hotels" | "Car rental"): RequestTab {
  if (service === "Visa assistance") return "Visa";
  if (service === "Hotels" || service === "Car rental") return "Other";
  return service;
}

function Index() {
  const search = Route.useSearch();
  const { copy } = useLanguage();
  const [brief, setBrief] = useState<TripBrief>(initialBrief);
  const [activeTab, setActiveTab] = useState<RequestTab>("Flights");
  const [open, setOpen] = useState(false);
  const intakeRef = useRef<HTMLFormElement>(null);
  useLocalizedMetadata(`${copy.home.titleStart}${copy.home.titleAccent}`, copy.home.lede);

  useEffect(() => {
    if (search.service || search.destination) {
      setBrief((previous) => ({
        ...previous,
        services: search.service ? [search.service] : previous.services,
        destination: search.destination ?? previous.destination,
      }));
    }
    if (search.service) setActiveTab(tabForService(search.service));
    if (search.brief) setOpen(true);
  }, [search.brief, search.service, search.destination]);

  const start = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    intakeRef.current?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "center" });
    intakeRef.current?.querySelector<HTMLInputElement>('input[name="destination"]')?.focus({ preventScroll: true });
  };

  const selectTab = (tab: RequestTab) => {
    setActiveTab(tab);
    setBrief((previous) => ({ ...previous, services: [...tabServices[tab]] }));
  };

  return (
    <EagleShell onStart={start}>
      <main>
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">{copy.home.eyebrow}</p>
              <h1 id="hero-title" className="display">{copy.home.titleStart}<span>{copy.home.titleAccent}</span></h1>
              <p className="hero-lede">{copy.home.lede}</p>

              <form ref={intakeRef} className="pass" onSubmit={(event) => { event.preventDefault(); setOpen(true); }}>
                <div className="pass-main">
                  <div className="pass-tabs" role="group" aria-label={copy.home.helpLabel}>
                    {tabs.map((tab) => (
                      <Button key={tab} type="button" variant={activeTab === tab ? "default" : "ghost"} aria-pressed={activeTab === tab} onClick={() => selectTab(tab)}>
                        {copy.home.tabs[tab]}
                      </Button>
                    ))}
                  </div>
                  <div className="pass-fields">
                    <label className="pass-field">
                      <span>{copy.home.destination}</span>
                      <Input name="destination" aria-label={copy.home.destination} placeholder={copy.home.destinationPlaceholder} maxLength={150} value={brief.destination} onChange={(event) => setBrief({ ...brief, destination: event.target.value })} />
                    </label>
                    <label className="pass-field">
                      <span>{copy.home.dates}</span>
                      <Input aria-label={copy.home.dates} placeholder={copy.home.datesPlaceholder} maxLength={120} value={brief.period} onChange={(event) => setBrief({ ...brief, period: event.target.value })} />
                    </label>
                    <label className="pass-field">
                      <span>{copy.home.origin}</span>
                      <Input aria-label={copy.home.origin} placeholder={copy.home.originPlaceholder} maxLength={150} value={brief.origin} onChange={(event) => setBrief({ ...brief, origin: event.target.value })} />
                    </label>
                    <div className="pass-field">
                      <span>{copy.home.travelers}</span>
                      <div className="pass-travelers">
                        <Button type="button" variant="outline" size="icon" aria-label={copy.home.removeTraveler} disabled={brief.travelers <= 1} onClick={() => setBrief({ ...brief, travelers: brief.travelers - 1 })}><Minus /></Button>
                        <output aria-live="polite" aria-label={`${brief.travelers} ${copy.home.travelerCount}`}>{brief.travelers}</output>
                        <Button type="button" variant="outline" size="icon" aria-label={copy.home.addTraveler} onClick={() => setBrief({ ...brief, travelers: brief.travelers + 1 })}><Plus /></Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pass-stub">
                  <span className="stub-label">{copy.home.nextDeparture}</span>
                  <strong className="stub-route">{brief.destination || copy.home.yourChoice}</strong>
                  <div className="pass-barcode" aria-hidden="true" />
                  <Button type="submit" className="pass-submit">{copy.home.getOptions} <ArrowRight /></Button>
                  <p className="pass-return">{copy.home.returning} <Link to="/trip">{copy.home.openTrip}</Link></p>
                </div>
              </form>
            </div>

            <figure className="hero-photo">
              <img src={heroImage.url} alt={copy.home.heroAlt} width="1200" height="1320" fetchPriority="high" />
              <div className="hero-stub" aria-hidden="true"><span>{copy.home.yourJourney}</span><strong>{copy.home.startsHere}</strong></div>
              <figcaption><MapPin aria-hidden="true" size={14} /> {copy.home.region}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section page-width" aria-labelledby="services-title">
          <div className="section-head">
            <div><p className="eyebrow">{copy.home.servicesEyebrow}</p><h2 id="services-title" className="display">{copy.home.servicesTitle}</h2></div>
            <p>{copy.home.servicesIntro}</p>
          </div>
          <div className="service-grid">
            {services.map(({ name }, index) => {
              const Icon = serviceIcons[index] ?? Compass;
              return (
                <Link key={name} to="/" search={{ brief: true, service: name }} className="service-card">
                  <Icon className="service-icon" aria-hidden="true" />
                  <span className="code">{copy.home.serviceCode} 0{index + 1}</span>
                  <h3>{copy.services[name]}</h3>
                  <p>{copy.home.serviceDescriptions[name]}</p>
                  <span className="more">{copy.home.planService} <ArrowUpRight /></span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="destinations section" aria-labelledby="destinations-title">
          <div className="page-width">
            <div className="section-head">
              <div><p className="eyebrow">{copy.home.destinationsEyebrow}</p><h2 id="destinations-title" className="display">{copy.home.destinationsTitle}</h2></div>
              <p>{copy.home.destinationsIntro} <Link to="/destinations">{copy.home.tellUsWhere}</Link>.</p>
            </div>
            <div className="dest-grid">
              {destinations.map((destination) => {
                const place = copy.home.destinationPlaces[destination.key];
                return (
                  <Link key={destination.code} to="/" search={{ brief: true, destination: place.name }} className="dest-card" aria-label={`${copy.home.planTripTo} ${place.name}`}>
                    <img src={destination.image.url} alt={place.alt} width="800" height="920" loading="lazy" decoding="async" />
                    <div className="dest-info">
                      <div><span className="code">{destination.code}</span><h3>{place.name}</h3><p>{place.description}</p></div>
                      <span className="dest-go" aria-hidden="true"><ArrowUpRight /></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="why section" aria-labelledby="why-title">
          <div className="page-width">
            <div className="section-head">
              <div><p className="eyebrow">{copy.home.whyEyebrow}</p><h2 id="why-title" className="display">{copy.home.whyTitle}</h2></div>
              <p>{copy.home.whyIntro}</p>
            </div>
            <div className="why-grid">
              {copy.home.reasons.map(({ title, description }, index) => {
                const Icon = reasonIcons[index] ?? MessageSquareText;
                return <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>;
              })}
            </div>
          </div>
        </section>

        <section className="section page-width" aria-labelledby="process-title">
          <div className="section-head">
            <div><p className="eyebrow">{copy.home.processEyebrow}</p><h2 id="process-title" className="display">{copy.home.processTitle}</h2></div>
            <p>{copy.home.processIntro}</p>
          </div>
          <div className="steps">
            {copy.home.processSteps.map(({ title, description }, index) => (
              <article className="step" key={title}>
                <span className="gate">{copy.home.stepCode} 0{index + 1}</span>
                <div className="num" aria-hidden="true">0{index + 1}</div>
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta page-width" aria-labelledby="final-title">
          <div className="final-pass">
            <div>
              <p className="eyebrow">{copy.home.finalEyebrow}</p>
              <h2 id="final-title" className="display">{copy.home.finalTitle}</h2>
              <p>{copy.home.finalIntro}</p>
            </div>
            <div className="actions">
              <Button onClick={() => setOpen(true)}>{copy.home.startBrief} <ArrowRight /></Button>
              <Button variant="secondary" asChild><Link to="/contact">{copy.home.talkAdvisor}</Link></Button>
            </div>
          </div>
        </section>
      </main>
      <TripBriefDialog open={open} onOpenChange={setOpen} brief={brief} onChange={setBrief} />
    </EagleShell>
  );
}
