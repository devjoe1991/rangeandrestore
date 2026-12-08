import type { Metadata } from 'next'
import Image from 'next/image'
import { buildMetadata, buildBreadcrumbs } from '@/lib/seo'
import { BUSINESS, BOOKING_URLS, WHATSAPP_URL } from '@/lib/constants'

export const metadata: Metadata = buildMetadata({
  title: 'Contact – Sports Massage Archway N19',
  description: 'Get in touch with Range and Restore Sports Massage in Archway, North London. Book online, call, WhatsApp or email us to book or ask a question.',
  path: '/contact',
})

const breadcrumbs = buildBreadcrumbs([{ name: 'Contact', path: '/contact' }])

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Range and Restore Sports Massage',
  url: 'https://rangeandrestore.co.uk',
  telephone: BUSINESS.phoneTel,
  email: BUSINESS.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '130 Junction Road',
    addressLocality: 'Archway',
    addressRegion: 'London',
    postalCode: 'N19 5LB',
    addressCountry: 'GB',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+442071640499',
    contactType: 'reservations',
    availableLanguage: 'English',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '08:00', closes: '20:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday','Sunday'], opens: '09:00', closes: '17:00' },
  ],
}

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />

      {/* ── Hero — building photo background ─────────────────── */}
      <div className="relative py-20 lg:py-28 overflow-hidden">
        <Image
          src="/range-and-restore-sports-massage-clinic-130-junction-road-archway-london.jpeg"
          alt="Range and Restore Sports Massage clinic exterior at 130 Junction Road, Archway, London N19 5LB"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brand-green/70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold text-white">Contact Range and Restore – Archway, London N19</h1>
          <p className="mt-4 text-xl text-white/80">Get in touch with Range and Restore</p>
          <p className="mt-2 text-white/60 text-sm">130 Junction Road, Archway, London N19 5LB</p>
        </div>
      </div>

      <div className="container-page container-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact actions */}
          <div>
            <h2 className="text-2xl font-bold text-page mb-3">Get in Touch</h2>
            <p className="text-page-muted mb-8">
              The quickest way to book is online, by phone or on WhatsApp. Prefer to ask a question first?
              Call, message or email Range and Restore directly and we&apos;ll get straight back to you.
            </p>

            {/* Primary actions */}
            <div className="space-y-3">
              <a
                href={BOOKING_URLS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full text-base"
              >
                Book Online
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="btn btn-primary w-full text-base"
              >
                Call {BUSINESS.phone}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full text-base"
              >
                Message us on WhatsApp
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="btn w-full text-base border-2 border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-white transition-colors"
              >
                Email Range and Restore
              </a>
            </div>

            {/* Details */}
            <div className="mt-10 space-y-6">
              <div>
                <h3 className="font-semibold text-page mb-1">Phone</h3>
                <a href={`tel:${BUSINESS.phoneTel}`} className="text-brand-teal hover:text-page font-medium min-h-[44px] inline-flex items-center">
                  {BUSINESS.phone}
                </a>
              </div>

              <div>
                <h3 className="font-semibold text-page mb-1">Address</h3>
                <address className="not-italic text-page-muted">
                  {BUSINESS.address}
                </address>
              </div>

              <div>
                <h3 className="font-semibold text-page mb-1">Opening Hours</h3>
                <p className="text-page-muted">Monday–Friday: 08:00–20:00</p>
                <p className="text-page-muted">Saturday–Sunday: 09:00–17:00</p>
              </div>

              <div>
                <h3 className="font-semibold text-page mb-1">WhatsApp</h3>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-brand-teal hover:text-page font-medium min-h-[44px] inline-flex items-center">
                  Message {BUSINESS.whatsapp} on WhatsApp
                </a>
              </div>

              <div>
                <h3 className="font-semibold text-page mb-1">Email</h3>
                <a href={`mailto:${BUSINESS.email}`} className="text-brand-teal hover:text-page font-medium min-h-[44px] inline-flex items-center">
                  {BUSINESS.email}
                </a>
              </div>
            </div>

            <div className="mt-8 bg-page-sage rounded-xl p-6">
              <h3 className="font-bold text-page mb-2">Location</h3>
              <p className="text-page-muted text-sm mb-3">
                Range and Restore is located at 130 Junction Road, Archway, London N19 5LB, within the same building as Reliable Scan, a private diagnostic ultrasound clinic.
              </p>
              <p className="text-page-muted text-sm">
                A short walk from Archway and Tufnell Park stations (Northern line). Easy to reach from Islington and across North London. Street parking is available nearby.
              </p>
            </div>
          </div>

          {/* Location & map */}
          <div>
            {/* Building exterior photo */}
            <div className="rounded-xl overflow-hidden relative aspect-[16/9]">
              <Image
                src="/range-and-restore-sports-massage-clinic-130-junction-road-archway-london.jpeg"
                alt="Exterior of Range and Restore Sports Massage clinic at 130 Junction Road, Archway, London N19 5LB — near Archway tube station, Northern Line"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3">
                <p className="text-white text-xs font-medium">130 Junction Road, Archway — this is what to look for when you arrive</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.420517744654!2d-0.1374028!3d51.560524099999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761bee259e36a3%3A0x91aa9e204602d18b!2sRange%20and%20Restore%20Sports%20Massage!5e0!3m2!1sen!2suk!4v1774130167749!5m2!1sen!2suk"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Range and Restore Sports Massage location"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
