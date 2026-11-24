import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { BedDouble, CalendarDays, MapPin, Minus, Plane, Plus, Search, Sparkles, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import fjordPhoto from "@/assets/geirangerfjord.webp.asset.json";
import fjordVideo from "@/assets/geirangerfjord.mp4.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Wander Far — Rest easy in Norway" },
    { name: "description", content: "Find quiet fjords, cozy cabins, and slow, wild mornings. Plan your Norwegian getaway with Wander Far." },
    { property: "og:title", content: "Wander Far — Rest easy in Norway" },
    { property: "og:description", content: "Quiet fjords, cozy cabins, and the slow, wild mornings you came for, all in one place." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const categories = [
  { name: "Stays", icon: BedDouble },
  { name: "Flights", icon: Plane },
  { name: "Experiences", icon: Sparkles },
] as const;

function prettyDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function Index() {
  const [category, setCategory] = useState<string>("Stays");
  const [destination, setDestination] = useState("Molde");
  const [arrival, setArrival] = useState("2027-06-18");
  const [departure, setDeparture] = useState("2027-06-24");
  const [travelers, setTravelers] = useState(3);
  const [searchOpen, setSearchOpen] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dates = `${prettyDate(arrival)} – ${prettyDate(departure)}`;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!motionAllowed) return;
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => setVideoReady(false));
  }, [motionAllowed]);

  return (
    <main className="travel-page">
      <header className="travel-header">
        <h1 className="travel-headline">
          <span className="headline-mask"><span className="headline-line">Wander far.</span></span>
          <span className="headline-mask"><span className="headline-line second">Rest easy.</span></span>
        </h1>
        <p className="travel-lede">Find quiet fjords, cozy cabins, and the slow, wild<br /> mornings you came for, all here in one place.</p>
      </header>

      <div className="travel-tabs" role="tablist" aria-label="Travel category">
        {categories.map(({ name, icon: Icon }) => (
          <Button key={name} variant="travelTab" role="tab" aria-selected={category === name} aria-controls="travel-search" onClick={() => setCategory(name)}>
            <Icon aria-hidden="true" />{name}
          </Button>
        ))}
      </div>

      <form id="travel-search" className="travel-search" aria-label={`${category} search`} onSubmit={(event) => { event.preventDefault(); setSearchOpen(true); }}>
        <label className="search-cell">
          <span className="field-label">Where to?</span>
          <span className="field-value"><MapPin aria-hidden="true" /><input className="destination-input" aria-label="Destination" value={destination} onChange={(event) => setDestination(event.target.value)} required /></span>
        </label>
        <div className="search-cell">
          <span className="field-label">Dates</span>
          <Popover>
            <PopoverTrigger asChild><Button variant="travelField" aria-label={`Dates: ${dates}`}><span className="field-value"><CalendarDays aria-hidden="true" />{dates}</span></Button></PopoverTrigger>
            <PopoverContent align="start" className="date-picker">
              <label>Arrival<input type="date" aria-label="Arrival" value={arrival} max={departure} onChange={(event) => { if (event.target.value) setArrival(event.target.value); }} /></label>
              <label>Departure<input type="date" aria-label="Departure" value={departure} min={arrival} onChange={(event) => { if (event.target.value) setDeparture(event.target.value); }} /></label>
            </PopoverContent>
          </Popover>
        </div>
        <div className="search-cell">
          <span className="field-label">Travelers</span>
          <Popover>
            <PopoverTrigger asChild><Button variant="travelField" aria-label={`Travelers: ${travelers}`}><span className="field-value"><UsersRound aria-hidden="true" />{travelers} {travelers === 1 ? "traveler" : "travelers"}</span></Button></PopoverTrigger>
            <PopoverContent align="start"><div className="traveler-picker"><span>Travelers</span><div className="traveler-count"><Button variant="outline" size="icon" aria-label="Remove traveler" disabled={travelers <= 1} onClick={() => setTravelers((count) => count - 1)}><Minus /></Button><output>{travelers}</output><Button variant="outline" size="icon" aria-label="Add traveler" onClick={() => setTravelers((count) => count + 1)}><Plus /></Button></div></div></PopoverContent>
          </Popover>
        </div>
        <Button variant="travelSearch" type="submit"><Search aria-hidden="true" />Search</Button>
      </form>

      <figure className="fjord-panel">
        <img className="fjord-media" src={fjordPhoto.url} alt="Still blue-hour waters at Geirangerfjord, with snowy mountains, a waterfall, and a glowing red cabin on the shore." fetchPriority="high" />
        {motionAllowed && <video ref={videoRef} className={`fjord-media fjord-motion${videoReady ? " is-ready" : ""}`} src={fjordVideo.url} muted loop autoPlay playsInline onPlaying={() => setVideoReady(true)} onError={() => setVideoReady(false)} aria-hidden="true" />}
        <figcaption className="location-chip"><strong>Geirangerfjord, Norge</strong><span>62.10° N</span></figcaption>
      </figure>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent>
          <DialogTitle>{category} in {destination}</DialogTitle>
          <DialogDescription>Your getaway, at a glance.</DialogDescription>
          <dl className="search-summary"><div><dt>Destination</dt><dd>{destination}</dd></div><div><dt>Dates</dt><dd>{dates}</dd></div><div><dt>Travelers</dt><dd>{travelers}</dd></div></dl>
          <p className="text-sm text-muted-foreground">Live booking availability isn’t connected yet.</p>
          <Button onClick={() => setSearchOpen(false)}>Back to planning</Button>
        </DialogContent>
      </Dialog>
    </main>
  );
}
