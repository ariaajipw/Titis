import { pageMetadata } from "@/components/ruang-teduh/content";
import { PublicPlaceholder } from "@/components/ruang-teduh/public-pages";

export const metadata = pageMetadata("en", "how-to-join");

export default function Page() {
  return <PublicPlaceholder locale="en" slug="how-to-join" />;
}
