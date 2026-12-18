import { motion, useReducedMotion } from 'framer-motion';
import { useSalon } from '@/context/SalonContext';
import { EDITORIAL_EASE, SectionHeader } from '@/components/motion/MotionPrimitives';

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function TeamSection() {
  const { config, labels, getSectionNumber } = useSalon();
  const reduced = useReducedMotion();

  if (!config.sections.team || config.team.length === 0) return null;

  return (
    <section id="equipe" className="relative py-20 sm:py-28 lg:py-32 bg-surface/40 border-y border-border/70">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={getSectionNumber('equipe')}
          eyebrow={labels.team.eyebrow}
          heading={labels.team.heading}
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {config.team.map((member, idx) => (
            <motion.article
              key={`${member.name}-${idx}`}
              initial={reduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: reduced ? 0 : Math.min(idx * 0.08, 0.24),
                ease: EDITORIAL_EASE,
              }}
              className={`group flex flex-col ${idx % 2 === 1 ? 'lg:mt-8' : ''}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-surface-elevated border border-border/70">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center editorial-grain bg-surface">
                    <span className="font-heading text-5xl italic text-accent">
                      {getInitials(member.name)}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-5">
                <h3 className="font-heading text-2xl text-fg">{member.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-accent font-medium">
                  {member.role}
                </p>
                {member.bio ? (
                  <p className="mt-3 text-sm text-muted leading-relaxed">{member.bio}</p>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

