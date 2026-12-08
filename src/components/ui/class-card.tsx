import type { YogaClass } from '@/content/classes';

type ClassCardProps = {
  yogaClass: YogaClass;
};

export function ClassCard({ yogaClass }: ClassCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/30">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-xl leading-tight">{yogaClass.name}</h3>
        <span className="rounded-full border border-line px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-soft">
          {yogaClass.level}
        </span>
      </div>
      <p className="mt-3 text-base leading-relaxed text-stone">{yogaClass.summary}</p>
      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
        <div>
          <dt className="font-display font-semibold text-ink">Durasi</dt>
          <dd className="mt-1 text-stone">{yogaClass.duration}</dd>
        </div>
        <div>
          <dt className="font-display font-semibold text-ink">Fokus</dt>
          <dd className="mt-1 text-stone">{yogaClass.focus.join(' · ')}</dd>
        </div>
      </dl>
      <p className="mt-auto pt-6 text-xs leading-relaxed text-stone-soft">
        Contoh konten. Tidak ada pendaftaran online di demo ini.
      </p>
    </article>
  );
}
