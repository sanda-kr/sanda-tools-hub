import { HubPage, hubMetadata } from "@/components/pages/hub";

export const metadata = hubMetadata("en");

export default function Page() {
  return <HubPage locale="en" />;
}
