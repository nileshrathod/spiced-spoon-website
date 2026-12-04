import {ArrowRight} from 'lucide-react';
import {siteContent} from '../content/siteContent';
import {assetUrl} from '../utils/assets';
import {ResilientImage} from './SocialIcons';

export function HeroSection() {
  const {hero, logoPath, logoAlt, businessName} = siteContent;

  return (
    <section
      id="home"
      className="py-12 sm:py-16 lg:py-20 border-b border-[var(--ss-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img
                  src={assetUrl(logoPath)}
                  alt={logoAlt}
                  width={44}
                  height={44}
                  className="w-11 h-11 rounded-xl object-contain shrink-0"
                />
                <p className="text-sm font-medium text-[var(--ss-gold)]">
                  {hero.eyebrow}
                </p>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[var(--ss-text)]">
                {hero.headline}
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--ss-text-muted)] max-w-xl">
                {hero.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-lg bg-[var(--ss-burgundy)] hover:bg-[var(--ss-burgundy-hover)] text-[var(--ss-on-accent)] text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#gallery"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:bg-[var(--ss-surface-alt)] text-[var(--ss-text)] text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {hero.secondaryCtaLabel}
              </a>
            </div>
          </div>

          {/* Right Culinary Visual */}
          <div className="lg:col-span-7 flex">
            <div className="w-full overflow-hidden rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] shadow-sm">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full w-full">
                <ResilientImage
                  src={hero.imagePath}
                  alt={hero.imageAlt}
                  loading="eager"
                  fallbackTitle={businessName}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
