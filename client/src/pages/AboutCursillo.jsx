import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PillarCard from '../components/PillarCard'

const PILLARS = [
  {
    icon: '🤝',
    title: 'The Encounter with Ourselves',
    description:
      'We begin by reflecting on who we are and on our current state of spirituality in a community of love.',
  },
  {
    icon: '✝️',
    title: 'The Encounter with Christ',
    description:
      'We hear what it truly means to be a Christian and experience the joy of a life centered on God.',
  },
  {
    icon: '👐',
    title: 'The Encounter with Others',
    description:
      "We go forth to leaven our environments — family, work, parish — with the Gospel and the love of Christ.",
  },
]

function Section({ id, title, children }) {
  return (
    <section id={id} className="py-14 md:py-18 border-b border-gray-100 last:border-0">
      <div className="max-w-[1100px] mx-auto px-6">
        <h2 className="font-['Lora'] text-[26px] md:text-[32px] font-bold text-[#1a1a1a] mb-6">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

export default function AboutCursillo() {
  return (
    <div className="fade-in">
      <PageHero
        label="About the Movement"
        title="What is Cursillo?"
        subtitle="Cursillo (pronounced KER SEE OH) — a short course in Christian community living."
      />

      {/* ── Three-Day Retreat ──────────────────────────────────────────────── */}
      <Section id="three-day" title="The Three-Day Retreat">
        <div className="max-w-[760px] space-y-5 text-[18px] text-gray-600 leading-[1.7]">
          <p>
            Cursillo starts with a three-day retreat of learning, sharing, and experiencing life in
            a Christian Community. The word "Cursillo" is Spanish, meaning "a short course." Cursillo
            is a shortened form of the full title: <em>Cursillo de Christiandad</em>, which means
            "A Short Course in Christian Community Living."
          </p>
          <p>
            During the three-day retreat, a person not only hears what it really means to be a
            Christian but actually gets to experience the joy of building and being a part of a
            genuine Christian Community.
          </p>
          <p>
            The weekend begins on Thursday evening and ends on Sunday evening. Those attending live
            and work together — listening to talks given by lay people and a Catholic priest,
            praying together, and sharing meals. The atmosphere of the weekend is one of love, joy,
            and grace.
          </p>
          <p>
            The weekend's talks (called <em>Rollos</em>) emphasize the true meaning of grace, the
            sacraments, the Mass, the nature and need of prayer, living one's daily life in union
            with God, living one's faith in a secular world, and introducing Christ to others by
            word and deed. A small group discussion follows each talk.
          </p>
          <p>Besides the talks there is also sharing, singing, fun, laughter, spontaneous informal prayer, and great food.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {[
            {
              day: 'Day of Faith',
              text: '"Without faith it is impossible to please Him, for he who comes to God must believe that He is, and that He is a rewarder of those who diligently seek Him." — Hebrews 11:6',
            },
            {
              day: 'Day of Love',
              text: 'We are reminded of His great, constant, and unconditional love for us — a love that endures even when we fall short.',
            },
            {
              day: 'Day of Hope',
              text: 'Hope keeps us moving forward. It fuels us to face impossible challenges and is a special gift from God in the day-to-day monotony and in difficult circumstances.',
            },
          ].map(({ day, text }) => (
            <div key={day} className="border border-gray-200 rounded-xl p-6 hover:border-[#2D5A27] transition-colors">
              <h3 className="font-['Lora'] text-[18px] font-bold text-[#2D5A27] mb-3">{day}</h3>
              <p className="text-[16px] text-gray-600 leading-[1.7] italic">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── History & Purpose ─────────────────────────────────────────────── */}
      <Section id="history" title="History &amp; Purpose">
        <div className="max-w-[760px] space-y-5 text-[18px] text-gray-600 leading-[1.7]">
          <p>
            The Cursillo Movement started when a group of priests and laymen in Majorca, Spain
            examined the condition of the Church and felt that something had to be done to assist
            it. From 1943 to 1947 they formulated a "method" to help renew the Church — a "short
            course" or "short experience" in the basic teachings of Jesus, as lived with other
            Christians. They also developed an ongoing program for after the three days, so that
            the initial enthusiasm would continue.
          </p>
          <p>
            Cursillo was deemed an official Movement of the Roman Catholic Church in the early
            1960s and was introduced into the Bay Area in 1961. It is approved by our local
            Bishops. Our Cursillo Movement in San Jose is part of a rich and international fabric
            of Cursillo movements worldwide, nationally, and locally in several languages.
          </p>
          <p>
            The first Cursillo in the United States was held in Waco, Texas, in 1957. Today it is a
            worldwide movement with centers in nearly all South and Central American countries, the
            United States, Canada, Mexico, Portugal, Puerto Rico, Great Britain, Ireland, France,
            Germany, Australia, Japan, Korea, the Philippines, and several African countries.
          </p>
          <p>
            Addressing the movement, Pope Paul VI said:{' '}
            <em>
              "Cursillo de Cristiandad — that is the word, purified through experience, affirmed by
              its fruits, that today travels with citizenship papers throughout the world."
            </em>
          </p>
        </div>
      </Section>

      {/* ── The Three Encounters ──────────────────────────────────────────── */}
      <Section id="encounters" title="The Three Encounters">
        <p className="text-[18px] text-gray-500 mb-8 max-w-[640px] leading-[1.7]">
          The Cursillo weekend is built around three transformative personal encounters.
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mb-8">
          {PILLARS.map((p) => <PillarCard key={p.title} {...p} />)}
        </div>
        <p className="text-[17px] text-gray-600 leading-[1.7] max-w-[760px]">
          The Cursillo Movement is not an organization per se, but rather a group of people who
          have participated in a Cursillo weekend — individuals living a life in the grace and love
          of God, making every effort to leaven their environments with the Gospel, so as to enable
          other people also to respond to the call of God.
        </p>
      </Section>

      {/* ── Brochure + CTA ───────────────────────────────────────────────── */}
      <section className="py-14 md:py-18">
        <div className="max-w-[1100px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <a
            href="https://drive.google.com/file/d/1k-o6r8jhSE7M7kFrbmMjDnS5BYIyx0Cf/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border-2 border-[#2D5A27] text-[#2D5A27] font-bold text-[16px] rounded-lg hover:bg-[#2D5A27] hover:text-white transition-colors min-h-[48px] flex items-center gap-2"
          >
            <span aria-hidden="true">📄</span> Download the Cursillo Brochure
          </a>
          <Link
            to="/weekends"
            className="px-6 py-3 bg-[#2D5A27] text-white font-bold text-[16px] rounded-lg hover:bg-[#1a3a16] transition-colors min-h-[48px] flex items-center"
          >
            View Upcoming Weekends →
          </Link>
        </div>
      </section>
    </div>
  )
}
