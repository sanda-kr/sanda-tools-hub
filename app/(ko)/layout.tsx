import { RootHtml, rootMetadata, rootViewport } from "@/components/RootHtml";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="ko">{children}</RootHtml>;
}
