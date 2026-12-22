import { ToolPage, toolMetadata, toolParams, type SlugProps } from "@/components/pages/tool";

export const dynamicParams = false;
export const generateStaticParams = toolParams;
export const generateMetadata = (props: SlugProps) => toolMetadata("ko", props);

export default function Page(props: SlugProps) {
  return <ToolPage locale="ko" params={props.params} />;
}
