import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/flights")({
  head: () => pageHead("Flights", "Route options and fare guidance for your dates, explained by an advisor before you choose."),
  component: () => <InfoPage eyebrow="SERVICE · FLT" title="Flights" intro="Route options and fare guidance for your dates, explained by an advisor before you choose." service="Flights" items={[["Tell us the route", "Share where you are flying from and to, your dates and how flexible they are."], ["Compare options", "An advisor explains suitable routes, connections and fares in plain language."], ["Baggage and seating", "Mention any baggage, seating or special assistance needs in your trip brief."], ["Book with our team", "Once you choose an option, our team guides you through the confirmed next steps."]]} />,
});
