import type { Metadata } from 'next'
import Link from 'next/link'
import { BOOKING_URLS } from '@/lib/constants'
import { buildMetadata, buildBreadcrumbs, buildFaqSchema } from '@/lib/seo'
import { ROUTES } from '@/lib/routes'

const PAGE_PATH = ROUTES.blog.christmasGiftMassageSaunaArchway
const PAGE_URL = `https://rangeandrestore.co.uk${PAGE_PATH}`

export const metadata: Metadata = buildMetadata({
  title: 'Christmas Gift Ideas: Massage and Private Sauna Gift Cards',
  description: 'Why a massage or private sauna session makes a thoughtful Christmas gift, what each budget buys and how our gift cards work. Archway, Highgate, Holloway, N19.',
  path: PAGE_PATH,
  image: 'https://rangeandrestore.co.uk/Gallery/private-infrared-hybrid-sauna-suite-range-and-restore-archway-north-london.jpg',
  author: true,
})

const breadcrumbs = buildBreadcrumbs([
  { name: 'Blog', path: ROUTES.blog.index },
  { name: 'Christmas Gift Ideas: Massage and Sauna', path: PAGE_PATH },
])

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Why a Massage or Private Sauna Session Makes a Thoughtful Christmas Gift',
  description: 'Why a massage treatment or a private infrared sauna session is a Christmas present that gets used, who each one suits, what each budget buys, and how Range and Restore gift cards work. For Archway, Holloway, Highgate, Tufnell Park and Kentish Town, North London.',
  image: 'https://rangeandrestore.co.uk/Gallery/private-infrared-hybrid-sauna-suite-range-and-restore-archway-north-london.jpg',
  author: {
    '@type': 'Person',
    name: 'Carlos Bonvicine',
    jobTitle: 'Founder & Lead Therapist',
    url: 'https://rangeandrestore.co.uk/about',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Range and Restore Sports Massage',
    url: 'https://rangeandrestore.co.uk',
  },
  datePublished: '2026-12-08',
  dateModified: '2026-12-08',
  url: PAGE_URL,
  mainEntityOfPage: PAGE_URL,
  keywords: 'massage gift card, massage gift voucher, sauna gift voucher, Christmas gift ideas, Christmas present ideas for him, Christmas present ideas for her, sports massage gift card London, massage gift card Archway, gift card Highgate, gift card Holloway, gift card Tufnell Park, gift card Kentish Town',
}

// Gift-buyer questions in the wording people search in December. Every fact
// here comes from the /gift-cards terms and the live service and Recovery
// Suite prices. Keep the visible list below and this schema identical: both
// render from this array.
const faqs = [
  {
    q: 'Can I buy a massage gift card for Christmas?',
    a: 'Yes. You choose the amount and buy it online through our booking system. The gift card is sent by email with its own unique code, and it can be used against any treatment at Range and Restore in Archway, including the private infrared sauna. It is valid for 12 months from the date you buy it, so they can book in January, in spring or whenever suits them.',
  },
  {
    q: 'How much should I put on a massage gift card?',
    a: 'It depends on what you want it to cover. £19 pays for a private 60-minute sauna session for one or two people. £50 covers a 30-minute sports massage on one problem area. £75 covers a 60-minute sports or deep tissue massage, a 60-minute relaxation massage or 60 minutes of reflexology. £85 covers a 60-minute pregnancy massage. £110 covers most standard 90-minute massages, or the 90-minute Sports Massage + Normatec session. You can also put on any amount you like and let them choose.',
  },
  {
    q: 'Can the gift card be used for the sauna?',
    a: 'Yes. Gift cards can be used for Recovery Suite sauna sessions as well as massage treatments. A private 60-minute session in our Infrared and Traditional Hybrid Sauna is £19. The room is theirs alone for the session, with its own shower, and the sauna fits two people, so it works as a present for a couple or two friends.',
  },
  {
    q: 'Is a massage a good present for someone who has never had one?',
    a: 'Yes, and it is a good way to get someone to try it. The first appointment starts with a few questions about how they feel and what they want from the session, and the therapist adjusts the pressure throughout. If they just want to switch off rather than have a sore spot worked on, a relaxation and restorative massage is the gentler choice. Either way, they can say what they want on the day.',
  },
  {
    q: 'What can the gift card not be used for?',
    a: 'Gift cards cannot be used to buy massage bundles or another gift card, and they cannot be exchanged for cash. They are non-refundable and last 12 months from the purchase date. Other Range and Restore treatments, including the sauna, can be paid for with one.',
  },
  {
    q: 'Can I buy a massage gift card for someone who is pregnant?',
    a: 'Yes. A gift card can be used for our 60-minute pregnancy massage, which is £85, so an £85 card covers the full session. It is a gentle, tailored treatment for the back, hip, pelvic and neck discomfort that often comes with pregnancy. If they have any pregnancy complications, or are in their first trimester, we recommend they check with their midwife or GP before booking.',
  },
  {
    q: 'Where can I buy a massage gift card near Archway, Holloway, Highgate, Tufnell Park or Kentish Town?',
    a: 'Range and Restore is at 130 Junction Road, Archway, London N19 5LB, a short walk from Archway and Tufnell Park stations on the Northern line. Highgate is one stop up the line and Kentish Town two stops down, the 134 bus runs from Kentish Town up Fortess Road, and Holloway is a few stops on the 43, 263 or 17. You do not need to visit to buy a card: it is bought online and arrives by email.',
  },
]

const faqSchema = buildFaqSchema(faqs)

const giftIdeas = [
  { price: '£19', name: 'Private infrared sauna', detail: 'A 60-minute session in our private Recovery Room, for one or two people, with its own shower.' },
  { price: '£50', name: '30-minute sports massage', detail: 'A focused session on one problem area, such as a stiff neck or tight calves.' },
  { price: '£75', name: '60-minute massage', detail: 'Sports or deep tissue, our most booked treatment with assessment included. Or relaxation massage, or reflexology.' },
  { price: '£85', name: 'Pregnancy massage', detail: 'A gentle, tailored 60-minute treatment for someone who is expecting.' },
  { price: '£110', name: 'Standard 90-minute massage or Massage + Normatec', detail: 'Most standard longer massages, or 60 minutes of sports massage followed by 30 minutes of Normatec compression.' },
  { price: 'Any amount', name: 'Let them choose', detail: 'Put on what you like and they pick the treatment, the length and the time.' },
]

function GiftCardButton({ variant = 'primary' }: { variant?: 'primary' | 'ink' }) {
  return (
    <a
      href={BOOKING_URLS.giftCards}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Buy a Gift Card (opens our booking system in a new tab)"
      className={variant === 'ink' ? 'btn-ink' : 'btn btn-primary'}
    >
      Buy a Gift Card
    </a>
  )
}

export default function ChristmasGiftMassageSaunaArchwayPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-page-sage section-md">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow-sm">Wellness Hub · Range and Restore</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-page mb-4">
            Why a Massage or Private Sauna Session Makes a Thoughtful Christmas Gift
          </h1>
          <div className="flex items-center gap-4 text-page-muted opacity-80 text-sm">
            <time dateTime="2026-12-08">8 December 2026</time>
            <span>·</span>
            <span>By Carlos Bonvicine</span>
          </div>
        </div>
      </div>

      <div className="container-page container-prose">
        <div className="prose prose-lg max-w-none text-page-muted space-y-6">
          <p className="text-xl font-medium text-page">
            If you are stuck for a Christmas present, a massage or a private sauna session is one of the few gifts that gets used rather than put in a drawer. It gives someone an hour that is entirely theirs, it helps with the aches most people are carrying by December, and a gift card lets them choose the treatment and the time.
          </p>

          <p>
            Most of us know someone who keeps rubbing the same shoulder, complains about their back after a week at the desk, or has been running through the cold mornings on tight calves. Most of us also know they will not book anything for themselves. A gift card takes that decision off them. It is also a present that does not come in the wrong size, does not need wrapping on Christmas Eve, and does not add to the pile.
          </p>

          <p>
            Below is why each option works as a gift, who it suits, what each budget buys, and how our gift cards work, from the team at Range and Restore on Junction Road in Archway.
          </p>

          <div className="not-prose rounded-2xl bg-page-sage p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
            <div>
              <p className="text-lg font-bold text-page">Range and Restore gift cards</p>
              <p className="text-sm text-page-muted mt-1">Any amount · any treatment, including the sauna · valid 12 months · sent by email</p>
            </div>
            <GiftCardButton />
          </div>

          <h2 className="text-2xl font-bold text-page mt-8 mb-3">Why is a massage a thoughtful Christmas present?</h2>

          <p>
            Because it answers something the person has actually told you. The stiff neck from looking at a laptop all year, the lower back that tightens up after a long drive, the legs that feel heavy after a season of training: a massage is a gift that says you were listening.
          </p>

          <p>
            At Range and Restore every treatment is delivered by a <Link href={ROUTES.team} className="link-inline">BTEC Level 5 Sports Massage and Soft Tissue Remedial Therapist</Link>, and the first appointment starts with a short assessment rather than a set routine. Your therapist asks what is bothering them, looks at how they move and then works on what they find, at a pressure that suits them. They leave with something specific to keep doing at home, not just an hour of feeling looser.
          </p>

          <p>
            It is also a gift that lasts beyond the day. Gift cards are valid for 12 months, so the person can book in for the quiet weeks of January, before a spring race, or the next time their back plays up.
          </p>

          <h2 className="text-2xl font-bold text-page mt-8 mb-3">Why is a private sauna session a good gift?</h2>

          <p>
            Our <Link href={ROUTES.recoverySuite.infraredSauna} className="link-inline">Infrared and Traditional Hybrid Sauna</Link> sits in a private Recovery Room at the quiet back of the clinic, with its own shower. For the length of the session the room is theirs alone. It is a warm, quiet hour on a cold December evening, with nobody needing anything from them.
          </p>

          <p>
            A 60-minute session is £19. The sauna fits two people and the price is per session, not per person, so one gift card can cover a couple, two friends or a parent and grown-up child. For a bigger present, it pairs well with a massage on the same visit.
          </p>

          <h2 className="text-2xl font-bold text-page mt-8 mb-3">Who is a massage or sauna gift card good for?</h2>

          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-page">The runner, cyclist or footballer</strong> training through winter: a <Link href={ROUTES.services.sportsDeepTissueMassage} className="link-inline">sports or deep tissue massage</Link> for tight calves, hamstrings and hips.</li>
            <li><strong className="text-page">The desk worker</strong> with a stiff neck and sore shoulders: a <Link href={ROUTES.services.backNeckPainMot} className="link-inline">Back and Neck Pain MOT</Link> or a 60-minute sports massage.</li>
            <li><strong className="text-page">The parent who never stops</strong>, or anyone who simply needs to switch off: a <Link href={ROUTES.services.relaxationRestorativeMassage} className="link-inline">relaxation and restorative massage</Link>, followed by the sauna if the budget stretches.</li>
            <li><strong className="text-page">Someone who is expecting</strong>: a 60-minute <Link href={ROUTES.services.pregnancyMassage} className="link-inline">pregnancy massage</Link>, gentle and tailored to how they feel.</li>
            <li><strong className="text-page">Someone who loves the heat</strong>, or has never tried a sauna: a private sauna session, on their own or with someone.</li>
            <li><strong className="text-page">Someone you are not sure about</strong>: a gift card for any amount, so they choose.</li>
          </ul>

          <h2 className="text-2xl font-bold text-page mt-8 mb-3">How much should I put on a massage gift card?</h2>

          <p>
            Here is what each amount covers at today&rsquo;s prices. Full details of each treatment are on our <Link href={ROUTES.services.index} className="link-inline">services page</Link>.
          </p>

          <div className="not-prose grid gap-3 sm:grid-cols-2">
            {giftIdeas.map((idea) => (
              <div key={idea.name} className="rounded-xl border border-page bg-card p-5">
                <p className="text-2xl font-black text-brand-teal">{idea.price}</p>
                <p className="font-bold text-page mt-1">{idea.name}</p>
                <p className="text-page-muted text-sm leading-relaxed mt-1">{idea.detail}</p>
              </div>
            ))}
          </div>

          <p>
            If you are unsure, £75 is the safe middle: it covers a full 60-minute massage, or a 30-minute massage and a sauna session with a little left over. For a fuller breakdown of what affects the price of a session, see <Link href={ROUTES.blog.sportsMassageCostPrices} className="link-inline">how much a sports massage costs</Link>.
          </p>

          <h2 className="text-2xl font-bold text-page mt-8 mb-3">How do Range and Restore gift cards work?</h2>

          <ul className="space-y-2 list-disc list-inside">
            <li>You choose the amount and pay online through our booking system.</li>
            <li>The gift card is sent by email with its own unique code, ready to forward, print or tuck inside a Christmas card.</li>
            <li>It can be used against any treatment at the clinic, including the sauna.</li>
            <li>It is valid for 12 months from the date you buy it.</li>
            <li>It cannot be used for massage bundles or to buy another gift card, and it is non-refundable.</li>
          </ul>

          <p>
            The full terms are on our <Link href={ROUTES.giftCards} className="link-inline">gift cards page</Link>.
          </p>

          <div className="not-prose rounded-2xl bg-page-sage p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
            <div>
              <p className="text-lg font-bold text-page">Sort a present in a couple of minutes</p>
              <p className="text-sm text-page-muted mt-1">Pick an amount, pay online and the gift card arrives by email.</p>
            </div>
            <GiftCardButton />
          </div>

          <h2 className="text-2xl font-bold text-page mt-8 mb-3">Is a massage a good gift for someone who has never had one?</h2>

          <p>
            Yes, and a gift card is often what gets people through the door for the first time. Nervous first-timers tend to worry about two things: that it will hurt, and that they will not know what to ask for. Neither is a problem. The session starts with a conversation, the therapist checks the pressure as they go, and the person on the couch is in charge throughout. If they would rather relax than have a sore spot worked on, the relaxation massage is the gentler place to start.
          </p>

          <h2 className="text-2xl font-bold text-page mt-8 mb-3">Christmas gifts for Archway, Holloway, Highgate, Tufnell Park and Kentish Town</h2>

          <p>
            Range and Restore is an independent sports massage clinic at 130 Junction Road, Archway, N19 5LB, named <Link href={ROUTES.awards} className="link-inline">New Sports Massage Clinic of the Year</Link> at the 2026/27 London and South East England Prestige Awards. Buying a gift card from us keeps your Christmas spending on a local high street, and it gives someone nearby a reason to come in.
          </p>

          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-page"><Link href={ROUTES.areasServed.archwayN19} className="link-inline">Archway</Link>:</strong> a short walk from Archway station along Junction Road.</li>
            <li><strong className="text-page"><Link href={ROUTES.areasServed.tufnellParkN7} className="link-inline">Tufnell Park</Link>:</strong> a short walk along Junction Road from Tufnell Park station.</li>
            <li><strong className="text-page"><Link href={ROUTES.areasServed.highgateN6} className="link-inline">Highgate</Link>:</strong> one stop on the Northern line to Archway, or a walk down the hill.</li>
            <li><strong className="text-page"><Link href={ROUTES.areasServed.kentishTownNw5} className="link-inline">Kentish Town</Link>:</strong> two stops on the Northern line, or the 134 bus straight up Fortess Road.</li>
            <li><strong className="text-page"><Link href={ROUTES.areasServed.hollowayN7} className="link-inline">Holloway</Link>:</strong> Holloway Road runs straight up to Archway, a few stops on the 43, 263 or 17 from the Nag&rsquo;s Head.</li>
          </ul>

          <p>
            You do not need to come in to buy one. Gift cards are bought online and sent by email, so they work just as well for someone in another part of London who is happy to make the trip.
          </p>

          <h2 className="text-2xl font-bold text-page mt-8 mb-3">Book something for yourself as well</h2>

          <p>
            December is when the year catches up with most people: more hours at the desk to clear the inbox, more travel, less sleep and training squeezed in around it all. If your own neck, back or legs are feeling it, book in before the festive weeks fill up. You can see every available time online and choose the one that suits you.
          </p>

          <h2 className="text-2xl font-bold text-page mt-12 mb-3">Common questions</h2>
          <div className="not-prose space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-page bg-card p-5">
                <h3 className="font-bold text-page mb-2">{faq.q}</h3>
                <p className="text-page-muted text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-accent rounded-2xl p-8 text-center sm:text-left">
          <h2 className="text-2xl font-black text-ink mb-4">Give the gift of health, recovery and wellbeing this Christmas</h2>
          <p className="text-brand-green font-semibold mb-6">
            A Range and Restore gift card for any amount, for any treatment including the private sauna, valid for 12 months. Or book a session for yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:flex-wrap">
            <GiftCardButton variant="ink" />
            <a
              href={BOOKING_URLS.sportsDeepTissue}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book a Massage (opens our booking system in a new tab)"
              className="btn-ink-outline"
            >
              Book a Massage
            </a>
            <a
              href={BOOKING_URLS.infraredHybridSauna}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book the Sauna (opens our booking system in a new tab)"
              className="btn-ink-outline"
            >
              Book the Sauna
            </a>
            <Link
              href={ROUTES.contact}
              className="inline-flex items-center justify-center text-ink font-semibold underline min-h-[44px] sm:ml-2"
            >
              Or ask a question first
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-page pt-8">
          <h3 className="text-lg font-semibold text-page mb-4">Related</h3>
          <div className="space-y-2">
            <Link href={ROUTES.giftCards} className="link-inline link-inline-tap">
              &rarr; Gift Cards
            </Link>
            <Link href={ROUTES.recoverySuite.infraredSauna} className="link-inline link-inline-tap">
              &rarr; Private Infrared Hybrid Sauna
            </Link>
            <Link href={ROUTES.blog.stressReliefMassageArchway} className="link-inline link-inline-tap">
              &rarr; Stress Relief Massage – Easing Tension and Switching Off
            </Link>
            <Link href={ROUTES.blog.pregnancyMassageBeforeDuringAfterArchway} className="link-inline link-inline-tap">
              &rarr; Before, During &amp; After Pregnancy: Supporting Your Body Through Every Stage of Motherhood
            </Link>
            <Link href={ROUTES.blog.sportsMassageCostPrices} className="link-inline link-inline-tap">
              &rarr; How Much Does a Sports Massage Cost?
            </Link>
          </div>
        </div>

        <div className="mt-6">
          <Link href={ROUTES.blog.index} className="text-brand-teal font-semibold hover:text-page min-h-[44px] inline-flex items-center">
            ← Back to Wellness Hub
          </Link>
        </div>
      </div>
    </>
  )
}
