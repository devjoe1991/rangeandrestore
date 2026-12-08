import type { Metadata } from 'next'
import Link from 'next/link'
import Image, { getImageProps } from 'next/image'
import { BookingButton } from '@/components/BookingButton'
import { HeroVideo } from '@/components/HeroVideo'
import { GoogleReviews } from '@/components/GoogleReviews'
import { ReviewsStrip } from '@/components/ReviewsStrip'
import { FacebookFeed } from '@/components/FacebookFeed'
import { AwardStrip } from '@/components/AwardStrip'
import { CardCarousel } from '@/components/CardCarousel'
import { CommunityTuesdayCard } from '@/components/CommunityTuesdayCard'
import { GivingBackCard } from '@/components/GivingBackStrip'
import { NhsDiscountCard } from '@/components/NhsDiscountStrip'
import { CorporateWellbeingStrip } from '@/components/CorporateWellbeingStrip'
import { SwipeCarousel } from '@/components/SwipeCarousel'
import { BOOKING_URLS, BUSINESS } from '@/lib/constants'
import { businessSchema, websiteSchema, buildMetadata, REVIEW_COUNT, REVIEW_RATING } from '@/lib/seo'
import { faqs } from '@/app/faqs/data'
import { ROUTES } from '@/lib/routes'

export const metadata: Metadata = buildMetadata({
  title: 'Sports Massage Archway N19 | BTEC L5 Therapists',
  description:
    `Sports massage clinic in Archway N19 with a team of BTEC Level 5 therapists. Rated ${REVIEW_RATING} from ${REVIEW_COUNT} Google reviews. Pain relief, injury recovery, mobility. Book online, sports massage from £50.`,
  path: '/',
})

/* Hero media: one 16:9 cut for md and up, one 5:4 cut for phones. Each has a
   poster (.jpg) and a muted loop (.mp4) made from the same frames. */
const HERO_MEDIA = '/hero/range-and-restore-sports-massage-team-archway-north-london'
const HERO_MEDIA_CLASS = 'absolute inset-0 w-full h-full object-cover object-top'
const heroPosterCommon = {
  alt: 'The Range and Restore sports massage clinic on Junction Road in Archway, North London',
  sizes: '100vw',
  loading: 'eager',
  fetchPriority: 'high',
} as const
const { props: { srcSet: heroPosterDesktop } } = getImageProps({ ...heroPosterCommon, src: `${HERO_MEDIA}.jpg`, width: 1024, height: 576 })
const { props: { srcSet: heroPosterMobile, ...heroPosterProps } } = getImageProps({ ...heroPosterCommon, src: `${HERO_MEDIA}-mobile.jpg`, width: 720, height: 576 })

const services = [
  {
    title: 'Sports & Deep Tissue Massage',
    price: 'From £50',
    problem: 'Training pain or a sports injury that won\'t clear up?',
    solution: 'Targeted deep tissue therapy releases tension, restores movement and gets you back to full training faster.',
    href: '/services/sports-deep-tissue-massage',
    bookingHref: BOOKING_URLS.sportsDeepTissue,
    image: '/sports-deep-tissue-massage-back-shoulder-treatment-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Therapist working deep tissue techniques through the back and shoulder during a sports massage at Range and Restore, Archway, North London',
  },
  {
    title: 'Back & Neck Pain MOT',
    price: 'From £75',
    problem: 'Desk-related back pain or a stiff neck?',
    solution: 'Full postural assessment and focused treatment targeting the exact muscles driving your pain.',
    href: '/services/back-neck-pain-mot',
    bookingHref: BOOKING_URLS.backNeckMot,
    image: '/back-neck-pain-mot-neck-massage-treatment-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Therapist supporting the head during neck and upper trapezius treatment as part of the Back and Neck Pain MOT at Range and Restore, Archway, North London',
  },
  {
    title: 'Advanced Clinical Massage',
    price: 'From £75',
    problem: 'Chronic pain, sciatica or persistent tension?',
    solution: 'Assessment-led clinical massage identifies the root cause — effective for back pain, nerve pain, RSI and postural conditions.',
    href: '/services/advanced-clinical-massage',
    bookingHref: BOOKING_URLS.advancedClinical,
    image: '/advanced-clinical-massage-assessment-treatment-room-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Carlos Bonvicine leading an assessment-led clinical massage session with the team in the treatment room at Range and Restore, Archway, North London',
  },
  {
    /* Matches the wording on /services, and keeps the card title to one line. */
    title: 'Cupping + Sports Massage',
    price: 'From £85',
    problem: 'Deep-seated tightness or fascial restriction holding you back?',
    solution: 'Integrated cupping plus sports and deep tissue therapy decompresses fascia, releases adhesions and accelerates recovery.',
    href: '/services/advanced-cupping-sports-deep-tissue',
    bookingHref: BOOKING_URLS.cuppingSportsDeepTissue,
    image: '/cupping-therapy-back-treatment-room-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Cupping therapy along the spine and back in the treatment room at Range and Restore, Archway, North London',
  },
  {
    title: '2-Hour Pain Relief Massage',
    price: '£170',
    problem: 'Multiple problem areas that need proper attention?',
    solution: 'An extended session gives your therapist the time to work through every area properly for deeper, lasting results.',
    href: '/services/2-hour-pain-relief-massage',
    bookingHref: BOOKING_URLS.twoHourRelief,
    image: '/2-hour-pain-relief-massage-treatment-room-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Client resting under a towel on the treatment table before an extended pain relief massage at Range and Restore, Archway, North London',
  },
  {
    title: 'Manual Lymphatic Drainage',
    price: 'From £75',
    problem: 'Recovering from surgery or dealing with swelling?',
    solution: 'Certified MLD, a gentle hands-on technique that may help reduce swelling and bruising after surgery.',
    href: '/services/manual-lymphatic-drainage',
    bookingHref: BOOKING_URLS.mld,
    image: '/manual-lymphatic-drainage-massage-therapist-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Range and Restore therapist treating a client during a manual lymphatic drainage session in Archway, North London',
  },
  {
    title: 'Relaxation Massage',
    price: 'From £75',
    problem: 'Burnt out or struggling to switch off?',
    solution: 'Gentle, pressure-adjusted treatment that calms your nervous system and leaves you genuinely restored.',
    href: '/services/relaxation-restorative-massage',
    bookingHref: BOOKING_URLS.relaxation,
    image: '/relaxation-restorative-massage-treatment-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Therapist delivering a calm, pressure-adjusted relaxation and restorative massage at Range and Restore, Archway, North London',
  },
  {
    title: 'MSK Scan + Clinical Massage',
    price: '£165 total',
    problem: 'Pain that keeps coming back, and still no clear diagnosis?',
    solution: 'Diagnostic MSK ultrasound with Reliable Scan, then a 60-minute clinical massage guided by the findings. Scan, written report and treatment under one roof.',
    href: '/services/msk-ultrasound-clinical-massage',
    bookingHref: BOOKING_URLS.mskUltrasoundMassage,
    image: '/clinical-massage-treatment-room-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Treatment room at Range and Restore, Archway, where MSK ultrasound scans and clinical massage take place, 130 Junction Road, North London',
  },
  {
    title: 'Normatec Compression Therapy',
    price: '£110 with massage',
    problem: 'Heavy legs after long runs, rides or shifts?',
    solution: 'Hyperice Normatec 3 Full Body compression for legs, hips and arms, as the last 30 minutes of our 90-minute Sports Massage + Normatec package.',
    href: '/recovery-suite/compression-therapy',
    bookingHref: BOOKING_URLS.packageCompressionMassage,
    image: '/recovery-suite/normatec-compression-therapy-archway.jpg',
    imageAlt: 'Hyperice Normatec 3 Full Body compression boots and attachments laid out on a treatment table at Range and Restore, Archway, North London',
  },
]

const concerns = [
  {
    title: 'Back, neck & shoulder pain',
    treatment: 'Back & Neck Pain MOT',
    href: ROUTES.services.backNeckPainMot,
    image: '/back-neck-pain-mot-neck-massage-treatment-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Focused neck and shoulder treatment during a Back and Neck Pain MOT at Range and Restore',
  },
  {
    title: 'Sports injuries',
    treatment: 'Sports & Deep Tissue Massage',
    href: ROUTES.services.sportsDeepTissueMassage,
    image: '/sports-deep-tissue-massage-back-shoulder-treatment-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Sports massage treatment for injury recovery at Range and Restore in Archway',
  },
  {
    title: 'Muscle tightness',
    treatment: 'Sports & Deep Tissue Massage',
    href: ROUTES.services.sportsDeepTissueMassage,
    image: '/sports-deep-tissue-massage-back-shoulder-treatment-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Deep tissue massage treatment for muscle tightness at Range and Restore in Archway',
  },
  {
    title: 'Persistent pain',
    treatment: 'Advanced Clinical Massage',
    href: ROUTES.services.advancedClinicalMassage,
    image: '/advanced-clinical-massage-assessment-treatment-room-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Assessment-led clinical massage for persistent pain at Range and Restore',
  },
  {
    title: 'Recovery & wellbeing',
    treatment: 'Relaxation & Restorative Massage',
    href: ROUTES.services.relaxationRestorativeMassage,
    image: '/relaxation-restorative-massage-treatment-range-and-restore-archway-north-london.jpg',
    imageAlt: 'Relaxation and restorative massage for recovery and wellbeing at Range and Restore',
  },
]

const blogPosts = [
  {
    title:    'The Mind-Body Connection: How Easing Pain Supports Mental Wellbeing',
    href:     '/blog/mind-body-connection-massage-mental-wellbeing-archway',
    date:     '23 Aug 2026',
    img:      '/seated-side-stretch-mobility-mind-body-connection-range-and-restore-archway-north-london.jpg',
    imgAlt:   'Seated side stretch showing comfortable range of movement — how easing pain and improving mobility supports mental wellbeing, Range and Restore, Archway',
    category: 'Wellbeing',
    readTime: '9 min read',
  },
  {
    title:    'Do I Need a Scan for My Injury? MSK Ultrasound, Explained',
    href:     '/blog/msk-ultrasound-scan-massage-archway',
    date:     '9 Jul 2026',
    img:      '/range-and-restore-sports-massage-clinic-130-junction-road-archway-london.jpeg',
    imgAlt:   'Range and Restore sports massage clinic at 130 Junction Road, Archway, where MSK ultrasound and clinical massage are available under one roof',
    category: 'Diagnostics',
    readTime: '8 min read',
  },
  {
    title:    'Sports Massage and Recovery for Cyclists in Archway',
    href:     '/blog/sports-massage-cycling-recovery-archway',
    date:     '14 May 2026',
    img:      '/cycling-recovery-sports-massage-archway-north-london.jpg',
    imgAlt:   'Sports massage and recovery for cyclists at Range and Restore, Archway, North London',
    category: 'Cycling',
    readTime: '9 min read',
  },
  {
    title:    'Faster Recovery with Normatec Compression, Now in Archway',
    href:     '/blog/normatec-full-body-compression-recovery-archway',
    date:     '13 May 2026',
    img:      '/recovery-suite/normatec-compression-therapy-archway.jpg',
    imgAlt:   'Hyperice Normatec 3 Full Body pneumatic compression now in the Recovery Suite at Range and Restore, Archway, North London',
    category: 'Recovery Suite',
    readTime: '8 min read',
  },
  {
    title:    'Marathon Massage in Archway: Your Pre and Post Race Recovery Guide',
    href:     '/blog/marathon-sports-massage-archway',
    date:     '13 Apr 2026',
    img:      '/giving-back/carlos-bonvicine-phab-runner-tcs-london-marathon-post-race-sports-massage.jpg',
    imgAlt:   'Carlos Bonvicine treating a Phab runner with post-race sports massage at the TCS London Marathon',
    category: 'Marathon',
    readTime: '6 min read',
  },
  {
    title:    'Sports Massage and Soft Tissue Therapy — Perform, Recover and Stay Pain-Free',
    href:     '/blog/sports-massage-soft-tissue-therapy-archway',
    date:     '26 Mar 2026',
    img:      '/sports-massage-soft-tissue-therapy-archway-north-london.jpeg',
    imgAlt:   'Sports massage and soft tissue remedial therapy at Range and Restore clinic in Archway, North London',
    category: 'Performance',
    readTime: '7 min read',
  },
]

const bundles = [
  { name: 'Pain Relief & Mobility Plan', label: '5 × 60 min', price: '£350', perSession: '£70/session', saving: 'Saving £25', valid: '6 months' },
  { name: 'Pain Relief & Mobility Plan', label: '10 × 60 min', price: '£650', perSession: '£65/session', saving: 'Saving £100', valid: '12 months' },
  { name: 'Advanced Recovery & Performance Plan', label: '5 × 90 min', price: '£500', perSession: '£100/session', saving: 'Saving £50', valid: '8 months' },
  { name: 'Advanced Recovery & Performance Plan', label: '10 × 90 min', price: '£950', perSession: '£95/session', saving: 'Saving £150', valid: '10 months' },
]

const teamMembers = [
  { name: 'Carlos Bonvicine', title: 'Founder & Lead Therapist', creds: 'BTEC Level 5 · MLD & Cupping Therapy', img: '/carlos-bonvicine-founder-lead-sports-massage-soft-tissue-therapist-range-and-restore-archway-north-london.jpeg', alt: 'Carlos Bonvicine, founder and lead therapist at Range and Restore, Archway', href: '/team#carlos-bonvicine', cta: 'Meet Carlos' },
  { name: 'Alison Isherwood', title: 'Sports Massage & Soft Tissue Remedial Therapist', creds: 'LSSM Graduate · BTEC Level 5', img: '/alison-isherwood-sports-massage-soft-tissue-therapist-range-and-restore-archway-north-london.jpeg', alt: 'Alison Isherwood, sports massage and soft tissue therapist at Range and Restore, Archway, North London', href: '/team#alison-isherwood', cta: 'Meet Alison' },
  { name: 'Darael Beckles', title: 'Sports Massage & Soft Tissue Remedial Therapist', creds: 'BTEC Level 5 · NLSSM Graduate · SMRT, MSMA', img: '/darael-beckles-sports-massage-soft-tissue-therapist-range-and-restore-archway-north-london.jpeg', alt: 'Darael Beckles, sports massage and soft tissue therapist at Range and Restore, Archway, North London', href: '/team#darael-beckles', cta: 'Meet Darael' },
  { name: 'Mateja Bracko-Mounti', title: 'Sports Massage & Soft Tissue Remedial Therapist', creds: "BTEC Level 5 (LSSM) · SMRT, MSMA · 18+ Years' Experience", img: '/mateja-bracko-mounti-sports-massage-soft-tissue-remedial-therapist-range-and-restore-archway-north-london.jpeg', alt: 'Mateja Bracko-Mounti, sports massage and soft tissue therapist at Range and Restore, Archway, North London', href: '/team#mateja-bracko-mounti', cta: 'Meet Mateja' },
]

export default function HomePage() {
  const previewFaqs = faqs.slice(0, 3)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />

      {/* ── 1. HERO ──────────────────────────────────────────── */}
      {/* Video only, nothing on top of it. The poster is the video's first frame,
          so the swap from image to video is invisible. Sizing and the tint
          live in globals.css (.home-hero*). */}
      <section className="home-hero relative overflow-hidden bg-brand-green" aria-label="Hero">
        <picture>
          <source media="(min-width: 768px)" srcSet={heroPosterDesktop} sizes={heroPosterCommon.sizes} />
          <img {...heroPosterProps} srcSet={heroPosterMobile} alt={heroPosterProps.alt} className={HERO_MEDIA_CLASS} />
        </picture>
        <HeroVideo desktopSrc={`${HERO_MEDIA}.mp4`} mobileSrc={`${HERO_MEDIA}-mobile.mp4`} className={HERO_MEDIA_CLASS} />
        <div aria-hidden="true" className="home-hero-tint absolute inset-0" />
      </section>

      {/* ── 1.5 AWARD STRIP ──────────────────────────────────── */}
      <AwardStrip />

      {/* ── 1.6 INTRO + BOOKING ROW ──────────────────────────── */}
      {/* Used to sit over the hero photo. Same sand surface as the award strip
          above and Services below, so the three read as one calm block: text on
          the left, the one action on the right (stacked and centred on phones). */}
      <section className="bg-sand-deep border-t border-brand-green/10" aria-label="Introduction">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex flex-col items-center text-center gap-5 md:flex-row md:justify-between md:text-left md:gap-10">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-teal mb-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-2.003 3.5-4.697 3.5-8.327a8 8 0 10-16 0c0 3.63 1.556 6.326 3.5 8.327a19.58 19.58 0 002.683 2.282 16.975 16.975 0 001.144.742z" clipRule="evenodd" /></svg>
              Archway · North London · N19 5LB
            </p>
            {/* The page's h1: it says what the clinic does and where. The slogan
                below is styled bigger but is a tagline, not the page title. */}
            <h1 className="font-extrabold text-ink tracking-tight text-xl sm:text-2xl leading-snug text-balance">
              Sports Massage <span className="text-brand-teal">&amp;</span> Soft Tissue Remedial Therapy in Archway
            </h1>
            <p className="text-muted text-sm sm:text-base mt-1 leading-relaxed">
              Expert, assessment-led treatment for pain relief, injury recovery and improved mobility. Delivered by a team of BTEC Level 5 qualified therapists, with treatment tailored to your individual needs.
            </p>
          </div>

          <div className="flex flex-row gap-3 flex-shrink-0">
            <BookingButton label="Book Your Session" variant="solid" />
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              aria-label="Call Range and Restore to book"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white/60 text-ink border border-brand-teal/50 hover:bg-white hover:border-brand-teal hover:shadow-lg hover:-translate-y-[1px] transition-all"
            >
              <PhoneIcon />
            </a>
          </div>
        </div>
      </section>

      <ReviewsStrip />

      {/* ── 1.7 CONCERN SELECTOR ─────────────────────────────── */}
      <section className="section bg-page-sage" aria-labelledby="concerns-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 sm:mb-9">
            <span className="eyebrow block mb-2">Find the right treatment</span>
            <h2 id="concerns-heading" className="text-2xl sm:text-3xl font-extrabold text-page tracking-tight">
              What can we help you with?
            </h2>
            <p className="text-page-muted text-sm sm:text-base font-medium max-w-2xl mx-auto mt-3">
              Choose what is bothering you to see the treatment we recommend.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {concerns.map((concern) => (
              <Link
                key={concern.title}
                href={concern.href}
                aria-label={`${concern.title}: view ${concern.treatment}`}
                className="group card-lift relative isolate overflow-hidden rounded-card bg-brand-green min-h-[210px] sm:min-h-[270px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal last:col-span-2 last:lg:col-span-1"
              >
                <Image
                  src={concern.image}
                  alt={concern.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1023px) 50vw, 20vw"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-green via-brand-green/35 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                  <span className="block text-base sm:text-lg font-black leading-tight text-balance">{concern.title}</span>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-accent">
                    {concern.treatment} <span aria-hidden="true">&rarr;</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviews />

      {/* ── 2. SERVICES ──────────────────────────────────────── */}
      <section className="section section-flush-t bg-sand-deep" aria-labelledby="treatments-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p
            className="font-extrabold text-page tracking-tighter sm:tracking-tight uppercase text-center whitespace-nowrap mb-7 -mx-2 sm:mx-0"
            style={{ fontSize: 'clamp(0.8rem, 4.3vw, 3.5rem)' }}
          >
            Move Better. Feel Better. Live Stronger.
          </p>
          <h2 id="treatments-heading" className="sr-only">Sports Massage Treatments and Recovery in Archway</h2>
          <SwipeCarousel
            label="Sports massage treatments and recovery"
            count={services.length}
            itemNoun="treatments"
            action={<Link href={ROUTES.services.index} className="btn btn-primary text-sm">View all services</Link>}
          >
            {services.map((s) => <ServiceCard key={s.href} s={s} />)}
            <ViewAllServicesCard />
          </SwipeCarousel>
        </div>
      </section>

      {/* ── 2.05 FEATURE CAROUSEL ────────────────────────────── */}
      <section className="bg-page pb-[clamp(3.5rem,6vw,5.5rem)] pt-[clamp(3.5rem,6vw,5.5rem)]" aria-labelledby="feature-carousel-heading">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 id="feature-carousel-heading" className="sr-only">
            Community Tuesday Clinic, the charities we support and our NHS and emergency services discount
          </h2>
          <CardCarousel
            label="Community Tuesday, our charities and the NHS discount"
            slides={[
              { key: 'community-tuesday', label: 'the Community Tuesday Clinic', node: <CommunityTuesdayCard /> },
              { key: 'giving-back', label: 'the charities we support', node: <GivingBackCard /> },
              { key: 'nhs', label: 'the NHS and emergency services discount', node: <NhsDiscountCard /> },
            ]}
          />
        </div>
      </section>

      {/* ── 2.25 RECOVERY SUITE ─────────────────────────────── */}
      <section className="section bg-brand-green" aria-labelledby="recovery-suite-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 id="recovery-suite-heading" className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
              The Recovery Suite at Range and Restore
            </h2>
            <p className="text-teal-tint/80 text-sm sm:text-base font-medium max-w-2xl mx-auto">
              Add focused recovery to your treatment plan with a private sauna session or full-body compression therapy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto mb-7">
            {[
              {
                title: 'Infrared Hybrid Sauna',
                desc: 'Private 60-minute session for one or two people, with traditional and full-spectrum infrared heat and your own shower. £19.',
                href: '/recovery-suite/infrared-sauna',
                bookingHref: BOOKING_URLS.recoverySuite,
                bookingLabel: 'Book the sauna',
              },
              {
                title: 'Normatec Compression Therapy',
                desc: 'Full-body compression for legs, hips and arms, included with a 60-minute sports massage in the £110 package.',
                href: '/recovery-suite/compression-therapy',
                bookingHref: BOOKING_URLS.packageCompressionMassage,
                bookingLabel: 'Book the package',
              },
            ].map((card) => (
              <article
                key={card.href}
                className="rounded-card p-6 bg-white/5 backdrop-blur-sm border border-brand-teal/30 card-lift flex flex-col"
              >
                <h3 className="font-black text-white text-lg leading-tight tracking-tight mb-2">
                  {card.title}
                </h3>
                <p className="text-teal-tint/80 text-sm leading-relaxed flex-1 mb-5">{card.desc}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={card.bookingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-accent text-ink hover:bg-white text-sm"
                  >
                    {card.bookingLabel}
                  </a>
                  <Link href={card.href} className="text-accent text-sm font-black inline-flex items-center min-h-[44px]">
                    Details <span aria-hidden="true" className="ml-1">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link href={ROUTES.recoverySuite.index} className="btn bg-accent text-ink hover:bg-white text-sm">
              Explore the Recovery Suite
            </Link>
          </div>
        </div>
      </section>


      {/* ── 2.5 PROMO BLOCK ───────────────────────────────────── */}
      <section className="bg-accent py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-black text-ink tracking-tight mb-1">Give the gift of movement</h2>
            <p className="text-brand-green text-sm font-semibold">Perfect for friends and family recovering from injury or needing relaxation.</p>
          </div>
          <Link href={ROUTES.giftCards} className="btn whitespace-nowrap bg-white/60 backdrop-blur-sm border border-brand-teal/50 text-ink hover:bg-white hover:border-brand-teal transition-all shadow-sm">
            Buy a Gift Card
          </Link>
        </div>
      </section>

      {/* ── 3. BUNDLE PRICING ────────────────────────────────── */}
      <section className="section bg-page" aria-labelledby="bundles-heading">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="eyebrow block mb-2" style={{ color: '#1a3d3a', borderBottomColor: '#1a3d3a' }}>Better Value</span>
            <h2 id="bundles-heading" className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
              Invest in your long-term wellbeing
            </h2>
            <p className="text-brand-green/80 mt-3 text-sm font-medium max-w-lg mx-auto">
              5 or 10 sessions at a lower price per session, for Sports &amp; Deep Tissue, Advanced Clinical, Back &amp; Neck MOT, Relaxation or MLD. Savings are against our standard £75 (60 min) and £110 (90 min) prices.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
            {bundles.map((b) => (
              <div key={b.label} className="rounded-2xl p-5 text-center relative flex flex-col card-lift border-2 bg-white border-brand-green/12">
                <p className="text-[0.7rem] sm:text-xs font-black leading-tight mb-1.5 min-h-[2.5em] text-brand-green">
                  {b.name}
                </p>
                <p className="text-[0.65rem] font-black uppercase tracking-widest mb-2 text-brand-green/80">
                  {b.label}
                </p>
                <p className="text-4xl font-black tracking-tight leading-none mb-1 text-brand-green">
                  {b.price}
                </p>
                <p className="text-xs font-bold mt-0.5 text-brand-green/80">
                  {b.perSession}
                </p>
                <div className="mt-2 mb-3">
                  <span className="text-[0.65rem] font-black uppercase tracking-widest px-2.5 py-1 rounded-md shadow-sm bg-accent text-ink">
                    {b.saving}
                  </span>
                </div>
                <p className="text-xs font-semibold mt-0 mb-4 text-brand-green/80">
                  Valid {b.valid}
                </p>
                <a
                  href={BOOKING_URLS.bundles}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto text-xs font-bold py-2 px-3 rounded-full transition-all bg-brand-green/10 text-brand-green hover:bg-brand-green hover:text-white"
                >
                  Book now
                </a>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href={ROUTES.services.massageBundles} className="btn btn-primary text-sm">See all bundle options</Link>
          </div>
        </div>
      </section>

      {/* ── 3.2 CORPORATE WELLBEING ──────────────────────────── */}
      <CorporateWellbeingStrip />

      {/* ── 3.5 WHY CHOOSE RANGE AND RESTORE ───────────────────── */}
      <section className="section section-flush-t bg-page-sage">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center text-page">
          <h2 className="text-3xl font-extrabold tracking-tight mb-8">Why Choose Range and Restore?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {[
              'BTEC Level 5 Sports Massage & Soft Tissue Remedial Therapists',
              'Advanced soft tissue and remedial techniques',
              'Certified Full Body Manual Lymphatic Drainage (MLD)',
              'Aftercare advice included in every session',
              'Based at 130 Junction Road, Archway N19 5LB',
              '5-Star Rated on Google Reviews'
            ].map((item) => (
              <div key={item} className="flex items-start gap-4 bg-card p-5 rounded-xl border-2 border-page card-lift">
                <svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" className="flex-shrink-0 text-brand-teal" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-bold text-page leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. ABOUT THE PRACTICE ────────────────────────────── */}
      <section className="section bg-page" aria-labelledby="about-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

            <div>
              <span className="eyebrow block mb-2">About the Practice</span>
              <h2 id="about-heading" className="text-2xl sm:text-3xl font-extrabold text-page tracking-tight mb-5">
                Treatment that starts with listening
              </h2>
              <p className="text-page-muted mb-6 font-medium">
                Every session at Range and Restore begins with a proper assessment. Our therapists take the time to understand your posture, movement, and concerns before any treatment begins. No two people are the same, and no two sessions are the same. Serving clients across North London including Islington, Tufnell Park, Finsbury Park and Holloway.
              </p>

              <Link href={ROUTES.team} className="btn bg-white/60 backdrop-blur-sm border border-brand-teal/50 text-ink hover:bg-white hover:border-brand-teal transition-all text-sm shadow-sm">Meet the Team →</Link>
            </div>

            {/* Clinic card */}
            <div className="bg-sand-deep text-ink rounded-3xl p-8 flex flex-col gap-5 border border-brand-green/10">
              <div>
                <p className="text-3xl font-extrabold tracking-tight leading-none mb-1 text-brand-green">Range and Restore</p>
                <p className="text-brand-green/90 text-sm font-bold">A team of BTEC Level 5 Sports Massage &amp; Soft Tissue Remedial Therapists</p>
                <p className="text-brand-green/80 text-xs font-bold mt-0.5">Certified MLD · Cupping Therapy · Fully Insured</p>
              </div>
              <p className="text-ink/90 text-sm leading-relaxed font-medium">
                &ldquo;Our goal is simple. Help you feel better and move better, using evidence-based soft tissue therapy tailored exactly to you.&rdquo;
              </p>
              <p className="text-brand-green/80 text-xs font-bold -mt-2">Carlos Bonvicine, Founder &amp; Lead Therapist</p>
              <div className="border-t border-brand-green/15 pt-4">
                <p className="text-xs text-brand-green uppercase tracking-widest font-extrabold">Based at</p>
                <p className="text-ink/90 text-sm mt-1 font-bold">130 Junction Road, Archway<br />London N19 5LB</p>
                <p className="text-sm mt-2">
                  <a href={`tel:${BUSINESS.phoneTel}`}
                    className="text-brand-green hover:text-brand-teal transition-colors font-bold inline-flex items-center gap-1.5 min-h-[44px]">
                    <PhoneIcon /> Call now to book
                  </a>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 5. MEET THE TEAM ─────────────────────────────────── */}
      <section className="section bg-page-sage" aria-label="Meet the Team">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="eyebrow block mb-2">Meet the Team</span>
          </div>
          {/* Horizontal scroll carousel (all breakpoints) */}
          <div className="-mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <div className="swipe-row">
              {teamMembers.map((m) => <TeamCard key={m.href} m={m} />)}
            </div>
          </div>
          <div className="mt-7 text-center">
            <Link href={ROUTES.team} className="btn btn-primary text-sm">Meet the full team</Link>
          </div>
        </div>
      </section>

      {/* ── 6. BLOG ──────────────────────────────────────────── */}
      <section className="section bg-sand-deep" aria-labelledby="blog-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-7 gap-4">
            <div>
              <span className="eyebrow block mb-1.5" style={{ color: '#1a3d3a', borderBottomColor: '#1a3d3a' }}>Blog</span>
              <h2 id="blog-heading" className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                Expert advice &amp; insights
              </h2>
            </div>
            <Link href={ROUTES.blog.index} className="text-brand-green text-sm font-bold hover:text-brand-teal transition-colors whitespace-nowrap hidden sm:block min-h-[44px] flex items-center">
              All posts →
            </Link>
          </div>

          {/* Mobile swipe */}
          <div className="sm:hidden -mx-4 px-4">
            <div className="swipe-row">
              {blogPosts.map((p) => (
                <BlogCard key={p.href} p={p} mobile />
              ))}
            </div>
          </div>

          {/* Desktop grid */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {blogPosts.map((p) => <BlogCard key={p.href} p={p} />)}
          </div>

          <div className="mt-6 sm:hidden">
            <Link href={ROUTES.blog.index} className="text-brand-green text-sm font-bold min-h-[44px] inline-flex items-center">
              View all posts →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6.5 RECENT ACTIVITY / SOCIALS ────────────────────── */}
      <FacebookFeed />

      {/* ── 7. FAQs PREVIEW ──────────────────────────────────── */}
      <section className="section bg-page" aria-labelledby="faq-preview-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 id="faq-preview-heading" className="text-2xl sm:text-3xl font-extrabold text-page tracking-tight mb-6">
            FAQs
          </h2>

          <div className="rounded-2xl border-2 border-brand-green overflow-hidden bg-card">
            {previewFaqs.map((faq, i) => (
              <details key={faq.q} className={`group ${i < previewFaqs.length - 1 ? 'border-b border-brand-green/15' : ''}`}>
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-page text-base leading-snug hover:bg-page-sage transition-colors min-h-[56px]">
                  {faq.q}
                  <span className="relative flex-shrink-0 w-7 h-7 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                    <span className="absolute w-3 h-[2px] bg-current rounded-sm"></span>
                    <span className="absolute w-[2px] h-3 bg-current rounded-sm transition-transform duration-300 group-open:rotate-90"></span>
                  </span>
                </summary>
                <div className="px-5 pb-5 text-page-muted leading-relaxed text-sm">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link href={ROUTES.faqs} className="btn btn-primary text-sm">See all FAQs</Link>
          </div>
        </div>
      </section>

      {/* ── 8. CTA BAR ───────────────────────────────────────── */}
      <section className="section-sm bg-accent" aria-label="Book a session">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl sm:text-4xl font-black text-ink tracking-tight mb-3">
            Ready to feel better?
          </h2>
          <p className="text-brand-green/90 mb-7 text-base font-semibold">
            Back pain, injury or tension holding you back? Book online or call Range and Restore directly.
          </p>
          <div className="flex flex-row gap-3 justify-center flex-wrap">
            <BookingButton label="Book Your Session" className="bg-white/60 backdrop-blur-sm border border-brand-teal/50 text-ink hover:bg-white hover:border-brand-teal transition-all" />
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              aria-label="Call Range and Restore to book"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white/60 backdrop-blur-sm border border-brand-teal/50 text-ink hover:bg-white hover:border-brand-teal hover:shadow-lg hover:-translate-y-[1px] transition-all"
            >
              <PhoneIcon />
            </a>
          </div>
        </div>
      </section>

    </>
  )
}

/* ── Sub-components ──────────────────────────────────────── */

/* Photo card: the image fills the card, copy sits over a scrim in the middle
   and the price is pinned bottom-right. Same fixed width and 4:5 ratio for
   every card, so titles and CTAs line up exactly as you swipe.

   Services without a photo yet fall back to the brand gradient — add `image`
   and `imageAlt` to the entry in `services` above and it swaps in. */
function ServiceCard({ s }: { s: typeof services[0] }) {
  const image = 'image' in s ? s.image : undefined
  const imageAlt = 'imageAlt' in s ? s.imageAlt : undefined
  const ctaHref = s.bookingHref
  const isTel = ctaHref.startsWith('tel:')

  return (
    <article className="group card-lift relative isolate rounded-card overflow-hidden bg-brand-green w-[min(80vw,320px)] sm:w-[300px] lg:w-[330px] aspect-square">
      {image ? (
        <Image
          src={image}
          alt={imageAlt || ''}
          fill
          /* draggable={false} stops a native image drag stealing the pointer
             mid-swipe. No onDragStart handler here — this is a server
             component; the carousel row cancels dragstart for the whole row. */
          draggable={false}
          className="object-cover select-none group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 300px, 330px"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-brand-green via-teal-mid to-brand-teal" />
      )}

      {/* Scrim — keeps the copy legible over any photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        /* Weighted to the bottom for depth, but dark enough through the middle
           to keep the centred copy legible over any photo. */
        style={{ background: 'linear-gradient(to top, rgba(8,28,26,0.92) 0%, rgba(8,28,26,0.78) 30%, rgba(8,28,26,0.62) 55%, rgba(8,28,26,0.44) 80%, rgba(8,28,26,0.32) 100%)' }}
      />

      {/* Stretched link: the whole card routes to the service page. Sits under
          the copy layer, which is pointer-events-none so nothing blocks it. */}
      <Link
        href={s.href}
        aria-label={`${s.title}, ${s.price}`}
        className="absolute inset-0 z-10 rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
      />

      {/* Copy block: centred in the middle of the card, and every row is a
          fixed height so the title, problem line and CTAs sit at the same y on
          every card as you swipe — one-line and two-line titles included.
          pb reserves room for the price pinned bottom-right. */}
      <div className="absolute inset-0 z-20 px-4 sm:px-5 pt-4 sm:pt-5 pb-12 sm:pb-14 pointer-events-none flex flex-col items-center justify-center text-center">
        {/* Sized down from text-lg so even the longest title ("Cupping +
            Sports / Deep Tissue Massage") stays on a single line at the
            narrowest card width. */}
        <div className="flex items-end justify-center min-h-[1.6rem] sm:min-h-[1.8rem]">
          {/* truncate, not just nowrap: if a longer title is ever added it
              ellipses inside the card rather than overflowing it. */}
          <h3 className="font-black text-white text-[13px] sm:text-[15px] leading-tight tracking-tight truncate">
            {s.title}
          </h3>
        </div>

        <div className="mt-1.5 flex items-start justify-center min-h-[2.1rem]">
          <p className="text-white/80 text-xs font-semibold leading-snug line-clamp-2">{s.problem}</p>
        </div>

        <div className="mt-3 flex items-center justify-center gap-3">
          <span className="text-white text-sm font-black inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-[gap] duration-300">
            Learn more
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>

          {/* Above the stretched link so Book now still reaches Jane */}
          <a
            href={ctaHref}
            {...(isTel ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            aria-label={`Book ${s.title}`}
            className="pointer-events-auto relative z-30 bg-white text-brand-teal-deep text-xs font-black px-4 py-2 rounded-full whitespace-nowrap hover:bg-brand-teal hover:text-white transition-colors"
          >
            Book now
          </a>
        </div>
      </div>

      {/* Price: pinned to the bottom-right corner of every card */}
      <span className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 pointer-events-none inline-flex items-center gap-1.5 text-white/85 text-xs font-black uppercase tracking-wider">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
          <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        {s.price}
      </span>
    </article>
  )
}

/* Last card in the services carousel — the end of the row is where someone
   who has swiped through everything is looking for the full list. */
function ViewAllServicesCard() {
  return (
    <Link
      href={ROUTES.services.index}
      className="group card-lift relative rounded-card overflow-hidden flex flex-col items-center justify-center text-center gap-3 p-6 w-[min(80vw,320px)] sm:w-[300px] lg:w-[330px] aspect-square bg-gradient-to-br from-brand-teal to-brand-green"
    >
      <span
        aria-hidden="true"
        className="w-14 h-14 rounded-full flex items-center justify-center text-brand-teal-deep bg-white group-hover:scale-110 transition-transform duration-300"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
      <h3 className="font-black text-white text-lg sm:text-xl leading-tight tracking-tight">View all services</h3>
      <p className="text-white/80 text-xs font-semibold leading-relaxed">
        Every treatment, price and duration in one place — including bundles and memberships.
      </p>
    </Link>
  )
}

function TeamCard({ m }: { m: typeof teamMembers[0] }) {
  return (
    <Link href={m.href} className="w-[270px] group bg-card rounded-2xl overflow-hidden border-2 border-page card-lift block">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={m.img}
          alt={m.alt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="270px"
        />
      </div>
      <div className="p-5">
        <p className="text-lg font-black text-page leading-tight min-h-[2.75rem]">{m.name}</p>
        <p className="text-brand-teal text-xs font-bold mt-1 leading-snug min-h-[2.25rem]">{m.title}</p>
        <p className="text-page-muted text-xs font-medium mt-1 leading-snug">{m.creds}</p>
      </div>
    </Link>
  )
}

function BlogCard({ p, dark, mobile }: { p: typeof blogPosts[0]; dark?: boolean; mobile?: boolean }) {
  const width = mobile ? 'w-[280px]' : 'w-full'
  return (
    <article className={`${width} group rounded-card overflow-hidden flex flex-col card-lift ${dark ? 'bg-forest-card' : 'bg-card border border-page'}`}>
      <div className="relative w-full h-48 flex-shrink-0 overflow-hidden">
        <Image
          src={p.img}
          alt={p.imgAlt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 640px) 280px, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,74,32,0.65) 0%, transparent 55%)' }} />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="bg-brand-green text-white text-[0.6rem] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
            {p.category}
          </span>
          <span className="bg-black/40 backdrop-blur-sm text-white/80 text-[0.6rem] font-semibold px-2.5 py-1 rounded-full">
            {p.readTime}
          </span>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="bg-black/40 backdrop-blur-sm text-white text-[0.65rem] font-semibold px-2.5 py-1 rounded-full">{p.date}</span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className={`font-black text-base leading-snug flex-1 mb-4 tracking-tight ${dark ? 'text-white' : 'text-page'}`}>
          <Link
            href={p.href}
            className={`hover:underline underline-offset-2 decoration-2 ${dark ? 'hover:text-accent decoration-accent' : 'hover:text-brand-green decoration-brand-green'}`}
          >
            {p.title}
          </Link>
        </h3>
        <Link
          href={p.href}
          className={`text-xs font-black uppercase tracking-wide min-h-[44px] flex items-center gap-2 transition-colors ${dark ? 'text-accent hover:text-white' : 'text-page hover:text-white'}`}
        >
          Read article <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
    </svg>
  )
}
