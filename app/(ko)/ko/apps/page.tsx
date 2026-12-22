import { AppsPage, appsMetadata } from "@/components/pages/apps";

export const metadata = appsMetadata("ko");

export default function Page() {
  return <AppsPage locale="ko" />;
}
