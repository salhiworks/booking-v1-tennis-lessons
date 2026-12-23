import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { formatDateKey } from '@/lib/time'
import { images } from '@/data/images'

/** "7:00 AM" → a large 7:00 and a small AM. The text stays the same for copying and for screen readers. */
function BoardTime({ value }: { value: string }) {
  const m = value.match(/^(\S+)\s(\S+)$/)
  if (!m) return <span className="board-num">{value}</span>
  return (
    <span className="whitespace-nowrap">
      <span className="board-num">{m[1]}</span> <span className="board-ampm">{m[2]}</span>
    </span>
  )
}

/** Hours as a scoreboard, with closures, address, phone and email, all from the dashboard. */
export function Location() {
  const { loading, known, days, closures } = useWeek()
  const { address, phone, email } = useBusinessIdentity()
  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-16 bg-band">
      <div className="wrap location-grid">
        <h2 id="location-title" className="title-xl location-title">
          Hours and location
        </h2>

        <div className="location-board">
          {loading ? (
            <div className="board h-[34rem]" aria-hidden="true" />
          ) : !known ? (
            <p className="text-[18px] text-ink-muted">Opening hours will be published soon.</p>
          ) : (
            <table className="board">
              <caption className="sr-only">Opening hours, Monday to Sunday, in the business’s local time</caption>
              <thead>
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">Opens</th>
                  <th scope="col">Closes</th>
                </tr>
              </thead>
              <tbody>
                {days.map((d) => (
                  <tr key={d.dow} className={d.isToday ? 'is-today' : ''}>
                    <th scope="row">
                      <span className="board-day">{d.name}</span>
                      {d.isToday && <span className="board-today">Today</span>}
                    </th>
                    {d.open ? (
                      <>
                        <td>
                          <BoardTime value={d.opens ?? ''} />
                        </td>
                        <td>
                          <BoardTime value={d.closes ?? ''} />
                        </td>
                      </>
                    ) : (
                      <td colSpan={2}>
                        <span className="board-closed">Closed</span>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {!loading && closures.length > 0 && (
            <div className="mt-6 text-[16px] sm:flex sm:gap-8">
              <h3 className="shrink-0 font-sans text-[16px] font-semibold leading-[1.75]">Also closed</h3>
              <ul className="flex-1">
                {closures.map((b) => (
                  <li key={b.id} className="flex flex-wrap gap-x-4 leading-[1.75]">
                    <span className="tnum">{formatDateKey(b.blocked_date, 'short')}</span>
                    {b.reason && <span className="min-w-0 break-words text-ink-muted">{b.reason}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="location-side">
          <img
            src={images.net.src}
            width={images.net.width}
            height={images.net.height}
            alt={images.net.alt}
            loading="lazy"
            decoding="async"
            className="location-photo"
          />
          {!loading && (
            <div>
              {address && (
                <>
                  <p className="location-address">{address}</p>
                  <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="link mt-1 inline-flex min-h-[44px] items-center text-[17px]">
                    Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                </>
              )}
              {phone && (
                <p>
                  <a href={telHref(phone)} className="tnum inline-flex min-h-[44px] items-center text-[18px] underline-offset-4 hover:underline" aria-label={`Call ${phone}`}>
                    {phone}
                  </a>
                </p>
              )}
              {email && (
                <p>
                  <a href={`mailto:${email}`} className="inline-flex min-h-[44px] items-center break-all text-[18px] underline-offset-4 hover:underline">
                    {email}
                  </a>
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
