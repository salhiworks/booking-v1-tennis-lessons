import type { CSSProperties } from 'react'
import { Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatFee } from '@/lib/serviceFacts'
import { telHref } from '@/lib/links'
import { ServiceName } from '@/components/ServiceName'
import type { Service } from '@/types/database'

/** The six places on a court that hold a lesson, in the order a visitor reads them (see .court-* in src/index.css). */
const PLACES = ['back-a', 'box-1', 'box-2', 'box-3', 'box-4', 'back-b'] as const

/**
 * The lessons, on a tennis court drawn to its real proportions: 78 × 36 feet, service lines 21 feet from the net.
 * Two backcourts and four service boxes hold one lesson each. It lies on its side on wide screens and stands
 * upright on phones and tablets. More than six lessons continue on a second court; places without a lesson stay
 * empty clay. The boxes grow when a name or a description is long, and the lines follow.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { phone } = useBusinessIdentity()

  const courts: Service[][] = []
  for (let i = 0; i < services.length; i += PLACES.length) courts.push(services.slice(i, i + PLACES.length))

  return (
    <section id="services" aria-labelledby="services-title" className="on-court scroll-mt-16 overflow-hidden">
      <div className="wrap court-section">
        <div className="court-head">
          <h2 id="services-title" className="title-xl">
            Lessons and prices
          </h2>
          <p className="max-w-[27rem] text-[18px] leading-[1.5]">
            Every lesson is private: one player and the coach. Pick the length and the focus that suit your game.
          </p>
        </div>

        {setup === 'loading' ? (
          <div className="court-stack" aria-busy="true">
            <span className="sr-only" role="status">
              Loading the services…
            </span>
            <Court lessons={[]} />
          </div>
        ) : services.length === 0 ? (
          <div className="mt-10">
            <p className="text-[20px]">
              {setup !== 'ready' ? 'The list of services will appear here soon.' : 'No services are open for online booking right now.'}
            </p>
            {phone && (
              <a href={telHref(phone)} className="btn-court mt-5">
                <Phone size={17} aria-hidden="true" /> Call {phone} to book
              </a>
            )}
          </div>
        ) : (
          <div className="court-stack">
            {courts.map((lessons, i) => (
              <Court key={i} lessons={lessons} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function Court({ lessons }: { lessons: Service[] }) {
  // Upright, a court with three lessons or fewer is drawn only as far as the net.
  const half = lessons.length > 0 && lessons.length <= 3
  return (
    <div className="court-frame">
      <ul className={`court ${half ? 'is-half' : ''}`}>
        {PLACES.map((place, i) =>
          lessons[i] ? (
            <Lesson key={place} place={place} service={lessons[i]} />
          ) : (
            <li key={place} className={`court-cell ${place}`} aria-hidden="true" />
          )
        )}
        <li className="court-cell alley-a" aria-hidden="true" />
        <li className="court-cell alley-b" aria-hidden="true" />
        <li className="court-net" aria-hidden="true" />
      </ul>
    </div>
  )
}

function Lesson({ service: s, place }: { service: Service; place: (typeof PLACES)[number] }) {
  const { requestBooking } = useBookingIntent()
  const price = formatFee(s.price)
  const letters = Math.max(1, ...s.name.split(/[\s-]+/).map((word) => word.length))
  return (
    <li className={`court-cell has-lesson ${place}`}>
      <h3 className={`lesson-name ${s.name.length > 24 ? 'is-long' : ''}`} style={{ '--letters': letters } as CSSProperties}>
        <ServiceName name={s.name} />
      </h3>
      {s.description && <p className="lesson-text">{s.description}</p>}
      <div className="lesson-foot">
        <p className="lesson-facts tnum">
          <span className={price ? 'lesson-price' : 'font-semibold'}>{price ?? 'Price on request'}</span>{' '}
          <span className="lesson-min">{s.duration_minutes} min</span>
        </p>
        <button type="button" onClick={() => requestBooking({ serviceId: s.id })} className="btn-court lesson-book" aria-label={`Book ${s.name}`}>
          Book
        </button>
      </div>
    </li>
  )
}
