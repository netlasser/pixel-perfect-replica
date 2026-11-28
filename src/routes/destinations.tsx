import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/destinations")({
  head: () => pageHead("Destinations", "From Dubai and Istanbul to Nairobi, Cairo, London and Paris — tell us where you want to go and we will help plan the journey."),
  component: () => <InfoPage page="destinations" />,
});
