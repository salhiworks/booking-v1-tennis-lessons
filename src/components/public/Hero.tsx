import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { todayStatus } from '@/lib/openStatus'
import { mapsHref } from '@/lib/links'
import { scrollThenFocus } from '@/lib/scrollFocus'
import { images } from '@/data/images'

/**
 * A court from straight above, across the whole screen. Its left sideline runs down out of the photo and
 * lands on the stem of the headline’s “T”: one line, from the clay to the words. The arithmetic that keeps
 * them aligned at every width is in .hero-* in src/index.css.
 */
export function Hero() {
  const { hours, blocked, timeZone } = useBusiness()
  const { address } = useBusinessIdentity()
  const status = todayStatus(hours, blocked, timeZone)
  return (
    <section id="top" aria-labelledby="hero-title" className="hero scroll-mt-24">
      <div className="hero-in">
        <div className="hero-photo">
          <picture>
            <source
              media="(min-width: 1024px)"
              srcSet={images.heroWide.srcSet}
              sizes="120vw"
              width={images.heroWide.width}
              height={images.heroWide.height}
            />
            <img
              src={images.heroTall.src}
              srcSet={images.heroTall.srcSet}
              sizes="108vw"
              width={images.heroTall.width}
              height={images.heroTall.height}
              alt={images.heroTall.alt}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>

        <div className="wrap hero-copy">
          <h1 id="hero-title" className="hero-title">
            <span className="block">Tennis lessons,</span> <span className="block">one to one.</span>
          </h1>
          <div className="hero-side">
            <p className="text-[18px] leading-[1.5] sm:text-[19px]">
              Private lessons for you or your child. Choose a lesson and a time; the coach confirms every request.
            </p>
            <a
              href="#book"
              onClick={(e) => {
                const book = document.getElementById('book')
                if (!book) return
                e.preventDefault()
                scrollThenFocus(book, document.getElementById('book-title'))
              }}
              className="btn-primary btn-big mt-5 w-full sm:w-auto lg:w-full"
            >
              Book a lesson
            </a>
            <div className="mt-4 text-[16px] text-ink-muted">
              {status && <p className="text-balance">{status}</p>}
              {address && (
                <a
                  href={mapsHref(address)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center text-balance break-words underline decoration-control underline-offset-4 hover:text-ink hover:decoration-ink"
                >
                  <span>
                    {address}
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
