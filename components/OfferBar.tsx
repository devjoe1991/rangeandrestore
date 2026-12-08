import { BOOKING_URLS } from '@/lib/constants'

/**
 * Sitewide announcement bar for the Christmas 2026 gift card promotion,
 * rendered above the sticky header on every page.
 *
 * The whole bar is the link, so the click target is the full width rather than
 * just the pill — the pill is a visual affordance inside it. It goes straight
 * to the gift card checkout in Jane (new tab), so buying a card is one click
 * from any page; the /gift-cards page keeps the full terms.
 *
 * The copy is written twice, short for phones and full for sm and up, so the
 * bar stays two or three tight lines at 390px instead of wrapping into a wall
 * above the hero. Screen readers get neither variant — the aria-label on the
 * anchor overrides the inner text — so the duplication is visual only.
 *
 * Server component: no client JS, and no dismiss control, so there is nothing
 * to hydrate and no layout shift above the hero.
 */
export function OfferBar() {
  return (
    <a
      href={BOOKING_URLS.giftCards}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Give the gift of health, recovery and wellbeing this Christmas. Buy a Range and Restore gift card for any amount, for any treatment including the sauna. Opens our booking system in a new tab"
      className="offer-bar group block"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-2 sm:py-2.5 flex items-center justify-center gap-2.5 sm:gap-4">

        <GiftIcon />

        <div className="min-w-0 text-left sm:text-center">
          <p className="text-white font-extrabold tracking-tight leading-tight text-[0.8125rem] sm:text-[0.9375rem]">
            Give the gift of health, recovery &amp; wellbeing
            <span className="hidden sm:inline text-white/80"> this Christmas</span>
          </p>

          <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 sm:justify-center text-xs leading-tight">
            <span className="rounded-full bg-accent-light px-2 py-[0.09375rem] text-ink font-black">GIFT CARDS</span>
            <span className="text-white/80 font-medium sm:hidden">· any treatment, including the sauna</span>
            <span className="hidden sm:inline text-white/80 font-medium">
              · any amount · any treatment, including the sauna · valid 12 months
            </span>
          </p>
        </div>

        <span className="offer-bar-cta">
          Buy a Gift Card <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </a>
  )
}

/** A wrapped present, drawn rather than set as an emoji. */
function GiftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"
      className="hidden sm:block text-accent-light flex-shrink-0" aria-hidden="true">
      <path d="M20 12v10H4V12" />
      <path d="M2 7h20v5H2z" />
      <path d="M12 22V7" />
      <path d="M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7Z" />
      <path d="M12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7Z" />
    </svg>
  )
}
