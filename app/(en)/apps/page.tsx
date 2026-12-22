import { AppsPage, appsMetadata } from "@/components/pages/apps";

export const metadata = appsMetadata("en");

export default function Page() {
  return <AppsPage locale="en" />;
}
