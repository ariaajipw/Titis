import { siteConfig } from '@/content/site-config';
import { Container } from '@/components/ui/container';

export function DemoNotice() {
  return (
    <aside
      role="note"
      aria-label="Catatan demo"
      className="border-b border-line bg-[#FBF3D9]"
    >
      <Container className="flex flex-col gap-1 py-3 text-sm text-stone sm:flex-row sm:items-center sm:gap-3">
        <span className="w-fit rounded-full bg-ink px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-paper">
          Demo
        </span>
        <p>{siteConfig.demoNotice}</p>
      </Container>
    </aside>
  );
}
