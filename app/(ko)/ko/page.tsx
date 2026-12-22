import { HubPage, hubMetadata } from "@/components/pages/hub";

export const metadata = hubMetadata("ko");

export default function Page() {
  return <HubPage locale="ko" />;
}
