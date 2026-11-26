import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Services", "Flights, visa assistance, tours, hotels and car rental — one trip brief for the help you need."),
  component: () => <InfoPage eyebrow="WHAT WE ARRANGE" title="Services" intro="Flights, visa assistance, tours, hotels and car rental — one trip brief for the help you need."  items={[["Flights", "Route options and fare guidance for your dates."], ["Visa assistance", "Guidance on organizing your application file."], ["Tours", "Experiences planned around your interests."], ["Hotels", "Accommodation options that fit your destination and stay."], ["Car rental", "Ground transport for the practical parts of your itinerary."]]} />,
});
