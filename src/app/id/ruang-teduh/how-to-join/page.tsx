import { pageMetadata } from "@/components/ruang-teduh/content";
import { PublicHowToJoin } from "@/components/ruang-teduh/public-pages";

export const metadata = pageMetadata("id", "how-to-join");

export default function Page() {
  return <PublicHowToJoin locale="id" />;
}
