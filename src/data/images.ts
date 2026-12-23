import { asset } from '@/lib/asset'

/**
 * Every photo on the site, in one place. Replace a file in public/images to change it everywhere.
 * All photos: Unsplash License (free for commercial use). Credits: README.md → "Photography".
 */
export interface SiteImage {
  src: string
  srcSet?: string
  width: number
  height: number
  alt: string
}

/**
 * The first photo comes in two crops of the same overhead picture: a wide one for desktops and a taller
 * one for phones. In both, the court's left sideline is placed exactly above the headline's first letter
 * (see .hero-photo in src/index.css). With your own photo, change --photo-line there to where the line is.
 */
export const images = {
  heroWide: {
    src: asset('/images/hero-wide.webp'),
    srcSet: `${asset('/images/hero-wide-1300.webp')} 1300w, ${asset('/images/hero-wide.webp')} 1900w`,
    width: 1900,
    height: 791,
    alt: '',
  },
  heroTall: {
    src: asset('/images/hero-tall.webp'),
    srcSet: `${asset('/images/hero-tall-640.webp')} 640w, ${asset('/images/hero-tall.webp')} 1000w`,
    width: 1000,
    height: 811,
    alt: 'A clay tennis court seen from straight above: a player at the baseline, and a long shadow across the clay',
  },
  firstLesson: {
    src: asset('/images/first-lesson.webp'),
    srcSet: `${asset('/images/first-lesson-760.webp')} 760w, ${asset('/images/first-lesson.webp')} 1100w`,
    width: 1100,
    height: 685,
    alt: 'The shadow of a player holding a racket, stretched across a clay court beside the sideline',
  },
  net: {
    src: asset('/images/net.webp'),
    width: 680,
    height: 561,
    alt: 'A net post and the corner of the net, with their shadows on the clay',
  },
} satisfies Record<string, SiteImage>
