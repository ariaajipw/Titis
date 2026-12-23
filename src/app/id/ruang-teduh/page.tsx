import { pageMetadata } from "@/components/ruang-teduh/content";
import { PublicHome } from "@/components/ruang-teduh/public-pages";

export const metadata = pageMetadata("id");

export default function Page() {
  return <PublicHome locale="id" />;
}
