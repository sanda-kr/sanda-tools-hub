import { HubPage, hubMetadata } from "@/components/pages/hub";

export const metadata = hubMetadata("ja");

export default function Page() {
  return <HubPage locale="ja" />;
}
