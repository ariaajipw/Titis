import { pageMetadata } from "@/components/ruang-teduh/content";
import { PublicClasses } from "@/components/ruang-teduh/public-pages";

export const metadata = pageMetadata("id", "classes");

export default function Page() {
  return <PublicClasses locale="id" />;
}
