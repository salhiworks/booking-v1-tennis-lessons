/** The mark: the T where a court’s two service lines meet, cropped to a square. Decorative: the name beside it is the label. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" fill="currentColor" />
      <path d="M0 11h40v5H22.5v24h-5V16H0z" fill="var(--mark-line, #fff)" />
    </svg>
  )
}
