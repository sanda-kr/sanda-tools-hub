import { GuidePage, guideMetadata, guideParams } from "@/components/pages/guide";
import type { SlugProps } from "@/components/pages/tool";

export const dynamicParams = false;
export const generateStaticParams = guideParams;
export const generateMetadata = (props: SlugProps) => guideMetadata("ja", props);

export default function Page(props: SlugProps) {
  return <GuidePage locale="ja" params={props.params} />;
}
