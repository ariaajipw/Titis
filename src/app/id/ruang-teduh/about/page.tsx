import { pageMetadata } from "@/components/ruang-teduh/content";
import { PublicAbout } from "@/components/ruang-teduh/public-pages";

export const metadata = pageMetadata("id", "about");

export default function Page() {
  return <PublicAbout locale="id" />;
}
