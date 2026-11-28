import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Services", "Flights, visa assistance, tours, hotels and car rental — one trip brief for the help you need."),
  component: () => <InfoPage page="services" />,
});
