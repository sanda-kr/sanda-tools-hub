import { ToolPage, toolMetadata, toolParams, type SlugProps } from "@/components/pages/tool";

export const dynamicParams = false;
export const generateStaticParams = toolParams;
export const generateMetadata = (props: SlugProps) => toolMetadata("ja", props);

export default function Page(props: SlugProps) {
  return <ToolPage locale="ja" params={props.params} />;
}
