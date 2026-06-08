import Reveal from './Reveal';
import { cn } from '@/lib/utils';

export default function SectionHeading({ tag, title, highlight, subtitle, center = true, light = false }) {
  return (
    <div className={cn('mx-auto max-w-2xl', center && 'text-center', center && 'mx-auto')}>
      {tag && (
        <Reveal>
          <span className="section-tag">{tag}</span>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2
          className={cn(
            'mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl',
            light ? 'text-white' : 'text-foreground'
          )}
        >
          {title} {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.12}>
          <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', light ? 'text-white/70' : 'text-muted-foreground')}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
