import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/destinations")({
  head: () => pageHead("Destinations", "From Dubai and Istanbul to Nairobi, Cairo, London and Paris — tell us where you want to go and we will help plan the journey."),
  component: () => <InfoPage eyebrow="WHERE TO NEXT" title="Destinations" intro="From Dubai and Istanbul to Nairobi, Cairo, London and Paris — tell us where you want to go and we will help plan the journey."  items={[["Popular routes", "Dubai, Istanbul, Nairobi, Cairo, London and Paris are common starting points for our travelers."], ["Anywhere else", "Planning somewhere not listed? Share the destination in your trip brief."]]} />,
});
