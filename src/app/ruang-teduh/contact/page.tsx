import { pageMetadata } from "@/components/ruang-teduh/content";
import { PublicContact } from "@/components/ruang-teduh/public-pages";

export const metadata = pageMetadata("en", "contact");

export default function Page() {
  return <PublicContact locale="en" />;
}
