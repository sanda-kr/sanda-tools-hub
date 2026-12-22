import { AppsPage, appsMetadata } from "@/components/pages/apps";

export const metadata = appsMetadata("ja");

export default function Page() {
  return <AppsPage locale="ja" />;
}
