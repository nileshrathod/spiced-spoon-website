import {siteContent} from '../content/siteContent';
import {ResilientImage} from './SocialIcons';

export function AboutSection() {
  const {about} = siteContent;

  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 border-b border-[var(--ss-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Photography Frame */}
          <div className="lg:col-span-5 flex">
            <div className="w-full overflow-hidden rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)]">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full">
                <ResilientImage
                  src={about.imagePath}
                  alt={about.imageAlt}
                  loading="lazy"
                  fallbackTitle="Spiced Spoon Kitchen Craft"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm font-medium text-[var(--ss-gold)] mb-3">
                About Spiced Spoon
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ss-text)]">
                {about.heading}
              </h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-[var(--ss-text)]">
                {about.lead}
              </p>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--ss-text-muted)]">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--ss-border)]">
              {about.highlights.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <h3 className="font-sans text-sm font-semibold text-[var(--ss-text)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ss-text-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
