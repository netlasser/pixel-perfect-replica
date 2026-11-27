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
import { initialBrief, processSteps, services, type TripBrief } from "@/lib/eagle";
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
      {
        name: "description",
        content:
          "Plan flights, visa assistance, tours, hotels and car rental with Eagle Travel and Tour. Tell us where you want to go and review your options with our team.",
      },
      { property: "og:title", content: "Eagle Travel and Tour — Where to next?" },
      {
        property: "og:description",
        content: "One trip brief for flights, visas, tours, stays and transport, with clear guidance from our team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const serviceIcons = [Plane, FileCheck2, Compass, BedDouble, CarFront];
const tabs = ["Flights", "Visa", "Tours", "Other"] as const;
type RequestTab = (typeof tabs)[number];
const tabServices = {
  Flights: ["Flights"],
  Visa: ["Visa assistance"],
  Tours: ["Tours"],
  Other: ["Hotels", "Car rental"],
} as const;

const destinations = [
  { name: "Dubai", code: "DXB", description: "City breaks and onward connections", image: dubaiImage, alt: "Dubai's modern skyline" },
  { name: "Istanbul", code: "IST", description: "Culture, cuisine and historic quarters", image: istanbulImage, alt: "Istanbul's historic skyline and mosques" },
  { name: "Nairobi", code: "NBO", description: "A gateway to Kenya and beyond", image: nairobiImage, alt: "Nairobi's city skyline and green surroundings" },
  { name: "Cairo", code: "CAI", description: "Ancient history and a vibrant capital", image: cairoImage, alt: "Cairo and the pyramids of Giza" },
  { name: "London", code: "LHR", description: "Global connections and iconic city stays", image: londonImage, alt: "London's skyline beside the River Thames" },
  { name: "Paris", code: "CDG", description: "Art, architecture and European journeys", image: parisImage, alt: "Parisian streets with the Eiffel Tower" },
];

const reasons = [
  {
    title: "One point of contact",
    description: "Share your plans once instead of repeating the same details for every part of the journey.",
    icon: MessageSquareText,
  },
  {
    title: "Options made clearer",
    description: "We help you consider routes, dates and practical requirements in plain language.",
    icon: ListChecks,
  },
  {
    title: "Connected planning",
    description: "Flights, stays, tours and ground transport can be considered as one itinerary.",
    icon: Workflow,
  },
  {
    title: "Honest next steps",
    description: "Review the details before continuing. Visa decisions remain with the relevant authorities.",
    icon: ShieldCheck,
  },
];

function tabForService(service: "Flights" | "Visa assistance" | "Tours" | "Hotels" | "Car rental"): RequestTab {
  if (service === "Visa assistance") return "Visa";
  if (service === "Hotels" || service === "Car rental") return "Other";
  return service;
}

function Index() {
  const search = Route.useSearch();
  const [brief, setBrief] = useState<TripBrief>(initialBrief);
  const [activeTab, setActiveTab] = useState<RequestTab>("Flights");
  const [open, setOpen] = useState(false);
  const intakeRef = useRef<HTMLFormElement>(null);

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
    intakeRef.current?.querySelector<HTMLInputElement>('input[aria-label="Destination"]')?.focus({ preventScroll: true });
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
              <p className="eyebrow">Eagle Travel and Tour</p>
              <h1 id="hero-title" className="display">
                Where to <span>next?</span>
              </h1>
              <p className="hero-lede">
                Flights, visa assistance, tours, hotels and car rental—planned around you, with clear guidance from our
                team.
              </p>

              <form
                ref={intakeRef}
                className="pass"
                onSubmit={(event) => {
                  event.preventDefault();
                  setOpen(true);
                }}
              >
                <div className="pass-main">
                  <div className="pass-tabs" role="group" aria-label="What can we help with?">
                    {tabs.map((tab) => (
                      <Button
                        key={tab}
                        type="button"
                        variant={activeTab === tab ? "default" : "ghost"}
                        aria-pressed={activeTab === tab}
                        onClick={() => selectTab(tab)}
                      >
                        {tab}
                      </Button>
                    ))}
                  </div>
                  <div className="pass-fields">
                    <label className="pass-field">
                      <span>Destination</span>
                      <Input
                        aria-label="Destination"
                        placeholder="City or country"
                        maxLength={150}
                        value={brief.destination}
                        onChange={(event) => setBrief({ ...brief, destination: event.target.value })}
                      />
                    </label>
                    <label className="pass-field">
                      <span>Travel dates</span>
                      <Input
                        aria-label="Travel dates"
                        placeholder="Dates or month"
                        maxLength={120}
                        value={brief.period}
                        onChange={(event) => setBrief({ ...brief, period: event.target.value })}
                      />
                    </label>
                    <label className="pass-field">
                      <span>Leaving from</span>
                      <Input
                        aria-label="Leaving from"
                        placeholder="City or airport"
                        maxLength={150}
                        value={brief.origin}
                        onChange={(event) => setBrief({ ...brief, origin: event.target.value })}
                      />
                    </label>
                    <div className="pass-field">
                      <span>Travelers</span>
                      <div className="pass-travelers">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label="Remove traveler"
                          disabled={brief.travelers <= 1}
                          onClick={() => setBrief({ ...brief, travelers: brief.travelers - 1 })}
                        >
                          <Minus />
                        </Button>
                        <output aria-live="polite" aria-label={`${brief.travelers} travelers`}>
                          {brief.travelers}
                        </output>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label="Add traveler"
                          onClick={() => setBrief({ ...brief, travelers: brief.travelers + 1 })}
                        >
                          <Plus />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pass-stub">
                  <span className="stub-label">YOUR NEXT DEPARTURE</span>
                  <strong className="stub-route">{brief.destination || "Your choice"}</strong>
                  <div className="pass-barcode" aria-hidden="true" />
                  <Button type="submit" className="pass-submit">
                    Get my options <ArrowRight />
                  </Button>
                  <p className="pass-return">
                    Returning traveler? <Link to="/trip">Open my trip</Link>
                  </p>
                </div>
              </form>
            </div>

            <figure className="hero-photo">
              <img
                src={heroImage.url}
                alt="A traveler looking toward an aircraft before departure"
                width="1200"
                height="1320"
                fetchPriority="high"
              />
              <div className="hero-stub" aria-hidden="true">
                <span>YOUR JOURNEY</span>
                <strong>Starts here</strong>
              </div>
              <figcaption>
                <MapPin aria-hidden="true" size={14} /> East Africa & beyond
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section page-width" aria-labelledby="services-title">
          <div className="section-head">
            <div>
              <p className="eyebrow">How we can help</p>
              <h2 id="services-title" className="display">
                Every part of the journey, together.
              </h2>
            </div>
            <p>Start with one service or bring us the whole plan. We’ll help you organize the practical details.</p>
          </div>
          <div className="service-grid">
            {services.map(({ name, description }, index) => {
              const Icon = serviceIcons[index] ?? Compass;
              return (
                <Link key={name} to="/" search={{ brief: true, service: name }} className="service-card">
                  <Icon className="service-icon" aria-hidden="true" />
                  <span className="code">SERVICE 0{index + 1}</span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <span className="more">
                    Plan this service <ArrowUpRight />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="destinations section" aria-labelledby="destinations-title">
          <div className="page-width">
            <div className="section-head">
              <div>
                <p className="eyebrow">Featured destinations</p>
                <h2 id="destinations-title" className="display">
                  A world of possibilities.
                </h2>
              </div>
              <p>
                A few popular places to begin. Planning somewhere else? <Link to="/destinations">Tell us where</Link>.
              </p>
            </div>
            <div className="dest-grid">
              {destinations.map((destination) => (
                <Link
                  key={destination.name}
                  to="/"
                  search={{ brief: true, destination: destination.name }}
                  className="dest-card"
                  aria-label={`Plan a trip to ${destination.name}`}
                >
                  <img
                    src={destination.image.url}
                    alt={destination.alt}
                    width="800"
                    height="920"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="dest-info">
                    <div>
                      <span className="code">{destination.code}</span>
                      <h3>{destination.name}</h3>
                      <p>{destination.description}</p>
                    </div>
                    <span className="dest-go" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="why section" aria-labelledby="why-title">
          <div className="page-width">
            <div className="section-head">
              <div>
                <p className="eyebrow">Why Eagle Travel</p>
                <h2 id="why-title" className="display">
                  Travel planning with a human touch.
                </h2>
              </div>
              <p>Clear advice and practical coordination, without losing sight of the person making the journey.</p>
            </div>
            <div className="why-grid">
              {reasons.map(({ title, description, icon: Icon }) => (
                <article key={title}>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section page-width" aria-labelledby="process-title">
          <div className="section-head">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 id="process-title" className="display">
                Tell us once. We’ll take it from there.
              </h2>
            </div>
            <p>From your first idea to the final details, each step stays clear and conversation-led.</p>
          </div>
          <div className="steps">
            {processSteps.map(([title, description], index) => (
              <article className="step" key={title}>
                <span className="gate">STEP 0{index + 1}</span>
                <div className="num" aria-hidden="true">
                  0{index + 1}
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta page-width" aria-labelledby="final-title">
          <div className="final-pass">
            <div>
              <p className="eyebrow">Your boarding pass to what’s next</p>
              <h2 id="final-title" className="display">
                Ready when you are.
              </h2>
              <p>Start with what you know. Share your trip details, then review the next steps with our team.</p>
            </div>
            <div className="actions">
              <Button onClick={() => setOpen(true)}>
                Start your trip brief <ArrowRight />
              </Button>
              <Button variant="secondary" asChild>
                <Link to="/contact">Talk to an advisor</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <TripBriefDialog open={open} onOpenChange={setOpen} brief={brief} onChange={setBrief} />
    </EagleShell>
  );
}
