import { pageMetadata } from "@/components/ruang-teduh/content";
import { PublicPlaceholder } from "@/components/ruang-teduh/public-pages";

export const metadata = pageMetadata("en", "classes");

export default function Page() {
  return <PublicPlaceholder locale="en" slug="classes" />;
}
