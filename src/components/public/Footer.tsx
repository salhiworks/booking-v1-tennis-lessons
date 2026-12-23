import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { SITE } from '@/config'

/** The end of the court: the service line across the page and the centre line down from it, with the name above. */
export function Footer() {
  const { groups } = useWeek()
  const { name, phone, email, address } = useBusinessIdentity()
  return (
    <footer className="on-court overflow-hidden">
      <div className="wrap">
        <p className="footer-name">{name || SITE.fallbackName}</p>
      </div>
      <div className="footer-line" aria-hidden="true" />
      <div className="wrap footer-boxes">
        <div className="footer-box">
          {address && (
            <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="footer-link break-words">
              <span>
                {address}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </span>
            </a>
          )}
          {phone && (
            <a href={telHref(phone)} className="footer-link tnum">
              {phone}
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className="footer-link break-all">
              {email}
            </a>
          )}
        </div>
        <div className="footer-box">
          <ul>
            {groups.map((g) => (
              <li key={g.label} className="flex flex-wrap justify-between gap-x-6 py-1.5">
                <span>{g.label}</span> <span className="tnum">{g.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 pb-6 pt-10 text-[15px]">
        <p>
          © {new Date().getFullYear()} {name || SITE.fallbackName}
        </p>
        <Link to="/admin" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">
          Owner sign-in
        </Link>
      </div>
    </footer>
  )
}
