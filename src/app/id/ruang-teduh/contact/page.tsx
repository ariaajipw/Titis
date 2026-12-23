import { pageMetadata } from "@/components/ruang-teduh/content";
import { PublicPlaceholder } from "@/components/ruang-teduh/public-pages";

export const metadata = pageMetadata("id", "contact");

export default function Page() {
  return <PublicPlaceholder locale="id" slug="contact" />;
}
