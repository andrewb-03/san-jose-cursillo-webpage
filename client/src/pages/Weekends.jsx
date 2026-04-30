import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

function SectionAnchor({ id, title, children }) {
  return (
    <section id={id} className="py-14 border-b border-gray-100 last:border-0 scroll-mt-20">
      <div className="max-w-[1100px] mx-auto px-6">
        <h2 className="font-['Lora'] text-[26px] md:text-[32px] font-bold text-[#1a1a1a] mb-6">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-4 py-3 border-b border-gray-100 last:border-0">
      <dt className="text-[14px] font-semibold uppercase tracking-widest text-gray-400 sm:w-48 shrink-0">
        {label}
      </dt>
      <dd className="text-[17px] text-gray-700 mt-0.5 sm:mt-0">{value}</dd>
    </div>
  )
}

export default function Weekends() {
  return (
    <div className="fade-in">
      <PageHero
        label="Cursillo Weekends"
        title="Weekends"
        subtitle="Cursillo weekends are held at Saint Clare's Retreat House in Soquel, California."
      />

      {/* ── Current Weekends ────────────────────────────────────────────── */}
      <SectionAnchor id="current" title="Current Weekends">
        <p className="text-[17px] text-gray-500 mb-8 max-w-[640px] leading-[1.7]">
          To protect the privacy of candidates, team members, sponsors, and religious, full names
          and details are shared via our newsletter. If you are not subscribed,{' '}
          <Link to="/contact" className="text-[#2D5A27] font-semibold hover:underline">
            contact the Communications Committee
          </Link>{' '}
          to be added.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Women's Weekend */}
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="bg-[#2D5A27] px-6 py-4">
              <p className="text-white/70 text-[13px] font-semibold uppercase tracking-widest mb-1">
                Women's Weekend
              </p>
              <p className="font-['Lora'] text-white text-[22px] font-bold">April 9–12, 2026</p>
            </div>
            <dl className="px-6 py-4">
              <InfoRow label="Rectora"   value="Frances Gonzalez-Corpuz" />
              <InfoRow label="Theme"     value="Jesus, Take the Wheel" />
              <InfoRow label="Saints"    value="St. Francis of Assisi, St. Anthony, St. Jude & Our Blessed Mother" />
              <InfoRow label="Scripture" value='"Where two or three are gathered in my name, there am I with them." — Matthew 18:20' />
              <InfoRow label="Check-in"  value="Thursday, April 9, 2026 at 6:30 PM" />
              <InfoRow label="Location"  value="St. Clare's Retreat Center, Soquel, CA" />
              <InfoRow label="Sponsors Night" value="Tuesday, March 24 at 6:30 PM — Holy Family Parish, San Jose" />
            </dl>
            <div className="px-6 pb-5 flex flex-wrap gap-3">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfpehKpLq1MHop317tLaSlmBOAB39xuzdL22G-n4qBanmJkfQ/viewform"
                target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#2D5A27] text-white text-[15px] font-semibold rounded-lg hover:bg-[#1a3a16] transition-colors"
              >
                Contact the Rectora
              </a>
              <a
                href="https://docs.google.com/spreadsheets/d/1w1UhWFhQok-_m1VUvBLFkTwxQhxyzZm8IhoGlm5gpkg/edit"
                target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 border border-[#2D5A27] text-[#2D5A27] text-[15px] font-semibold rounded-lg hover:bg-[#2D5A27] hover:text-white transition-colors"
              >
                Prayer Chart
              </a>
            </div>
          </div>

          {/* Men's Weekend */}
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="bg-[#2D5A27] px-6 py-4">
              <p className="text-white/70 text-[13px] font-semibold uppercase tracking-widest mb-1">
                Men's Weekend
              </p>
              <p className="font-['Lora'] text-white text-[22px] font-bold">April 30 – May 3, 2026</p>
            </div>
            <dl className="px-6 py-4">
              <InfoRow label="Rector"    value="Mike Kurtz" />
              <InfoRow label="Theme"     value="Come Worship the Lord" />
              <InfoRow label="Saints"    value="St. Thérèse of Lisieux & St. Padre Pio" />
              <InfoRow label="Scripture" value='"Whoever wishes to come after me must deny himself, take up his cross, and follow me." — Matthew 16:24' />
              <InfoRow label="Check-in"  value="Thursday, April 30, 2026 at 6:30 PM" />
              <InfoRow label="Location"  value="St. Clare's Retreat Center, Soquel, CA" />
              <InfoRow label="Sponsors Night" value="Wednesday, April 22 at 6:30 PM — Church of the Resurrection, Sunnyvale" />
            </dl>
            <div className="px-6 pb-5 flex flex-wrap gap-3">
              <a
                href="https://forms.gle/sNG4rMkvpw3TJmLj9"
                target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#2D5A27] text-white text-[15px] font-semibold rounded-lg hover:bg-[#1a3a16] transition-colors"
              >
                Contact the Rector
              </a>
              <a
                href="https://docs.google.com/spreadsheets/d/109A1qUASid8mkLSBRZIOrDrt5KCV_WxMrisQ7mf0Woc/edit"
                target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 border border-[#2D5A27] text-[#2D5A27] text-[15px] font-semibold rounded-lg hover:bg-[#2D5A27] hover:text-white transition-colors"
              >
                Prayer Chart
              </a>
            </div>
          </div>
        </div>
      </SectionAnchor>

      {/* ── Upcoming Weekends ──────────────────────────────────────────────── */}
      <SectionAnchor id="upcoming" title="Upcoming Weekends">
        <p className="text-[18px] text-gray-600 leading-[1.7] max-w-[640px]">
          Future weekend dates will be announced via our newsletter. Contact the Communications
          Coordinator to be added to the mailing list so you don't miss the announcement.
        </p>
        <Link
          to="/contact"
          className="inline-block mt-6 px-6 py-3 bg-[#2D5A27] text-white font-bold text-[16px] rounded-lg hover:bg-[#1a3a16] transition-colors min-h-[48px] leading-normal flex items-center"
        >
          Contact the Communications Coordinator
        </Link>
      </SectionAnchor>

      {/* ── Make My Weekend ────────────────────────────────────────────────── */}
      <SectionAnchor id="make" title="Make My Weekend">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-5 text-[18px] text-gray-600 leading-[1.7]">
            <p>
              Thank you for your interest in making your Cursillo Weekend! The Cursillo Weekend is
              designed to bring a deeper understanding of Christian Life through experienced
              community, and to provide an opportunity for spiritual growth within the Roman
              Catholic Tradition.
            </p>
            <p>
              To attend, you must be present for the entire weekend — starting Thursday evening
              and ending Sunday evening. Any adult looking to grow closer to Christ may apply.
            </p>
            <p className="font-semibold text-[#1a1a1a]">To register:</p>
            <ol className="list-decimal list-inside space-y-2 text-[17px]">
              <li>Fill out the Candidate Application forms below.</li>
              <li>
                Find a sponsor. We can help you find one if needed — see{' '}
                <a
                  href="https://www.sanjosecursillo.org/resources/sponsorship"
                  target="_blank" rel="noopener noreferrer"
                  className="text-[#2D5A27] font-semibold hover:underline"
                >
                  Sponsorships
                </a>
                .
              </li>
              <li>
                Submit your non-refundable $50 deposit along with your application. Full cost is $280.
              </li>
            </ol>
            <p>
              Please do not let cost hold you back — scholarships are available. Contact the{' '}
              <Link to="/contact" className="text-[#2D5A27] font-semibold hover:underline">
                Pre-Cursillo Chair
              </Link>{' '}
              for assistance.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-['Lora'] text-[20px] font-bold text-[#1a1a1a]">Application Forms</h3>
            {[
              {
                label: 'San Jose Cursillo Brochure',
                href:  'https://drive.google.com/file/d/1k-o6r8jhSE7M7kFrbmMjDnS5BYIyx0Cf/view?usp=sharing',
              },
              {
                label: 'Diocese of San Jose Waiver & Medical Form',
                href:  'https://drive.google.com/file/d/1wqxtgvdqy_KI6gThJfsdp1kE6qwJ5dWD/view?usp=sharing',
              },
              {
                label: 'Dietary Special Needs & Restrictions',
                href:  'https://drive.google.com/file/d/1pfdJELwbJCi5HTDIVZaqDpCbJApzvroU/view?usp=sharing',
              },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 border border-gray-200 rounded-xl px-5 py-4 hover:border-[#2D5A27] hover:text-[#2D5A27] transition-colors group"
              >
                <span className="font-semibold text-[16px] text-gray-700 group-hover:text-[#2D5A27]">
                  {label}
                </span>
                <span className="text-gray-400 group-hover:text-[#2D5A27] shrink-0" aria-hidden="true">↗</span>
              </a>
            ))}
            <Link
              to="/contact"
              className="block mt-2 px-6 py-3 bg-[#2D5A27] text-white font-bold text-[16px] text-center rounded-lg hover:bg-[#1a3a16] transition-colors"
            >
              Contact the Pre-Cursillo Chair
            </Link>
          </div>
        </div>
      </SectionAnchor>

      {/* ── Serve a Weekend ────────────────────────────────────────────────── */}
      <SectionAnchor id="serve" title="Serve a Weekend">
        <div className="max-w-[640px] space-y-5 text-[18px] text-gray-600 leading-[1.7]">
          <p>
            Have you already made your Cursillo weekend? Giving back by serving on a team is one
            of the most rewarding ways to stay connected to the community and deepen your own
            faith journey.
          </p>
          <p>
            There are several ways to serve: as a core team member, a service team member, or by
            giving a <em>Rollo</em> (talk). Contact the Three Day Chair to express your interest
            or to learn more about what serving entails.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-block mt-6 px-6 py-3 bg-[#2D5A27] text-white font-bold text-[16px] rounded-lg hover:bg-[#1a3a16] transition-colors min-h-[48px] flex items-center"
        >
          Contact the Three Day Chair
        </Link>
      </SectionAnchor>

      {/* ── Packing List ───────────────────────────────────────────────────── */}
      <SectionAnchor id="packing" title="Packing List">
        <p className="text-[17px] text-gray-500 mb-8 max-w-[560px] leading-[1.7]">
          The retreat runs Thursday evening through Sunday evening at Saint Clare's Retreat House.
          Here is what to bring:
        </p>
        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-2 max-w-[680px]">
          {[
            'Comfortable, modest clothing for 4 days',
            'Pajamas / sleepwear',
            'Personal toiletries',
            'Any required medications',
            'Rosary and/or prayer books',
            'Bible',
            'Journal and pen',
            'Comfortable walking shoes',
            'Layers / light jacket (retreat house can be cool)',
            'Spending money for personal needs',
            'Open heart and open mind',
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 py-2 border-b border-gray-100">
              <span className="text-[#2D5A27] font-bold mt-0.5" aria-hidden="true">✓</span>
              <span className="text-[17px] text-gray-700">{item}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[16px] text-gray-500 italic max-w-[560px]">
          Note: Do not bring laptops, work materials, or anything that may distract you from the
          experience. Cell phone use is discouraged during the retreat.
        </p>
      </SectionAnchor>

      {/* ── Weekend Payments ──────────────────────────────────────────────── */}
      <SectionAnchor id="payments" title="Weekend Payments">
        <p className="text-[18px] text-gray-600 leading-[1.7] max-w-[640px] mb-8">
          We offer the option to pay your weekend fees by check or cash (via mail) or online via
          credit card. Please do not let cost hold you back — scholarships are available for those
          with financial need.
        </p>

        {/* Fee table */}
        <div className="border border-gray-200 rounded-xl overflow-hidden max-w-[500px] mb-8">
          {[
            { label: 'Full Weekend Cost',          amount: '$280', note: 'Candidates & Team Members' },
            { label: 'Non-Refundable Deposit',     amount: '$50',  note: 'Due with application' },
            { label: 'Remaining Balance Due',      amount: '$230', note: 'By or at start of weekend' },
          ].map(({ label, amount, note }) => (
            <div key={label} className="flex items-center justify-between gap-4 px-5 py-4 border-b border-gray-100 last:border-0">
              <div>
                <p className="font-semibold text-[17px] text-[#1a1a1a]">{label}</p>
                <p className="text-[14px] text-gray-400">{note}</p>
              </div>
              <p className="font-['Lora'] text-[22px] font-bold text-[#2D5A27] shrink-0">{amount}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=9YD7C2UHVHMUG&source=url"
            target="_blank" rel="noopener noreferrer"
            className="px-6 py-3.5 bg-[#2D5A27] text-white font-bold text-[16px] rounded-lg hover:bg-[#1a3a16] transition-colors text-center"
          >
            Pay Online (PayPal / Credit Card)
          </a>
          <div className="border border-gray-200 rounded-xl px-6 py-4">
            <p className="font-semibold text-[16px] text-[#1a1a1a] mb-1">Pay by Check or Cash</p>
            <p className="text-[15px] text-gray-600">
              Mail to: San Jose Cursillo Movement<br />
              P.O. Box 6648, San Jose, CA 95150<br />
              <span className="text-gray-400">Make checks payable to <em>San Jose Cursillo Secretariat</em></span>
            </p>
          </div>
        </div>
      </SectionAnchor>
    </div>
  )
}
