import "@/styles/ruang-teduh.css";
import { PublicDocument } from "@/components/ruang-teduh/public-pages";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PublicDocument locale="id">{children}</PublicDocument>;
}
