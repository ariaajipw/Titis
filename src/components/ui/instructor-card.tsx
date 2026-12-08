import type { Instructor } from '@/content/instructors';

type InstructorCardProps = {
  instructor: Instructor;
};

export function InstructorCard({ instructor }: InstructorCardProps) {
  return (
    <article className="h-full rounded-xl border border-line bg-white p-6">
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="grid size-14 shrink-0 place-items-center rounded-full bg-ink font-display text-lg font-bold text-paper"
        >
          {instructor.initials}
        </div>
        <div>
          <h3 className="text-xl leading-tight">{instructor.name}</h3>
          <p className="mt-1 text-sm text-stone-soft">{instructor.role}</p>
        </div>
      </div>
      <p className="mt-4 text-base leading-relaxed text-stone">{instructor.bio}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Spesialisasi ${instructor.name}`}>
        {instructor.specialties.map((specialty) => (
          <li
            key={specialty}
            className="rounded-full border border-line px-3 py-1 text-xs text-stone-soft"
          >
            {specialty}
          </li>
        ))}
      </ul>
    </article>
  );
}
