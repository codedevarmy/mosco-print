import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function ContactUsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMobile('');
    setMessage('');
  };

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Corporate Office Details */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-secondary">
              CONTACT US
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Contact us
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              We give life to your brands with millions of colors. Mosco Prints is an India-based print service firm that helps clients promote &amp; give life to their brand with millions of colors. We fuse local touch &amp; broader imagination with cost-effective service and solutions that feel like an extension of your organization.
            </p>
          </div>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-5">
            <span className="font-mono text-label-sm text-light-on-surface-variant">
              CORPORATE OFFICE - BANGALORE
            </span>
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-light-on-surface">
                {SITE_INFO.brandUpper}
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {SITE_INFO.address}
              </p>
            </div>
            <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-2 font-mono text-body-sm tabular-nums">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="text-light-secondary hover:underline flex items-center gap-2"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Email: {SITE_INFO.email}</span>
              </a>
              <div className="text-light-on-surface flex items-center gap-2">
                <Phone
                  className="w-4 h-4 text-light-secondary shrink-0"
                  aria-hidden="true"
                />
                <span>Mobile: {SITE_INFO.contactPhonesDisplay}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Get In Touch Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Get In Touch
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Send us a message regarding packaging, commercial printing, or sample requests.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 text-light-on-surface-variant absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    inputMode="email"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-light-on-surface">
                Mobile Number (+91)
              </span>
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 98441 00000"
                inputMode="tel"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-light-on-surface">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your print requirements or schedule a visit to our 2,000+ sample gallery..."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-end">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span>Send message</span>
              </button>
            </div>

            {submitted && (
              <div
                role="status"
                className="rounded border border-success bg-light-surface-container-low p-4 flex items-center gap-3 text-light-on-surface"
              >
                <CheckCircle2
                  className="w-5 h-5 text-success shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md">
                  Thank you. Your message has been routed to our Bengaluru sales desk.
                </span>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Full-Width Google Map Section */}
      <section className="max-w-7xl mx-auto px-6 pb-14">
        <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden shadow-sm flex flex-col">
          <div className="px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <MapPin
                className="w-6 h-6 text-light-secondary shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  Mosco Prints India Pvt Ltd — Bommanahalli Pressroom
                </span>
                <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                  {SITE_INFO.addressCompact}
                </span>
              </div>
            </div>
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-md hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <iframe
            title="Mosco Prints India Pvt Ltd — Google Map"
            src={SITE_INFO.mapsEmbedUrl}
            className="w-full h-72 border-0 bg-light-surface-container-low"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
