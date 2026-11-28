import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/flights")({
  head: () => pageHead("Flights", "Route options and fare guidance for your dates, explained by an advisor before you choose."),
  component: () => <InfoPage page="flights" service="Flights" />,
});
