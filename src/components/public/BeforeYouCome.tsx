import { images } from '@/data/images'

/** What a new player should know before the first lesson. Plain, honest, easy for the owner to edit here. */
const STEPS = [
  { title: 'Come ten minutes early', body: 'Wear tennis shoes and clothes you can move in.' },
  { title: 'Rally with the coach', body: 'You hit together first, so the coach can see how you play.' },
  { title: 'Pick one thing to work on', body: 'You choose it together, and the next lesson starts from there.' },
]
const WEATHER = { title: 'Rain or too much heat?', body: 'The coach will contact you about a new time.' }

export function BeforeYouCome() {
  return (
    <section id="before" aria-labelledby="before-title" className="first scroll-mt-16 overflow-hidden">
      <div className="wrap first-top">
        <h2 id="before-title" className="title-xl first-title">
          Your first lesson
        </h2>
        <img
          src={images.firstLesson.src}
          srcSet={images.firstLesson.srcSet}
          sizes="(min-width: 1024px) 66vw, 100vw"
          width={images.firstLesson.width}
          height={images.firstLesson.height}
          alt={images.firstLesson.alt}
          loading="lazy"
          decoding="async"
          className="first-photo"
        />
      </div>
      {/* The baseline: the photo stands on it, and the three steps hang from its marks. */}
      <div className="wrap">
        <ol className="baseline">
          {STEPS.map((s) => (
            <li key={s.title} className="baseline-step">
              <h3 className="text-[26px] lg:text-[30px]">{s.title}</h3>
              <p className="mt-2 max-w-[22rem] text-[17px] text-ink-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="first-note">
          <strong className="font-semibold text-ink">{WEATHER.title}</strong> {WEATHER.body}
        </p>
      </div>
    </section>
  )
}
