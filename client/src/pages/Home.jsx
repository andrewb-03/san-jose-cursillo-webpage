import { Link } from 'react-router-dom'
import PillarCard from '../components/PillarCard'
import QuickLinkCard from '../components/QuickLinkCard'

const PILLARS = [
  {
    icon: '🤝',
    title: 'The Encounter with Ourselves',
    description: 'Discover your gifts and recognize the grace God has placed within your life.',
  },
  {
    icon: '✝️',
    title: 'The Encounter with Christ',
    description: 'Experience a personal, transforming relationship with Jesus Christ.',
  },
  {
    icon: '👐',
    title: 'The Encounter with Others',
    description: "Carry Christ's love into your family, workplace, and the world around you.",
  },
]

const QUICK_LINKS = [
  { label: 'Make My Weekend',     desc: 'Register for an upcoming three-day Cursillo retreat.',     to: '/weekends#make'     },
  { label: 'Serve a Weekend',     desc: 'Give back by serving on a team for a retreat weekend.',    to: '/weekends#serve'    },
  { label: 'Weekend Payments',    desc: 'Make a secure payment for your weekend registration.',     to: '/weekends#payments' },
  { label: 'Donate',              desc: 'Support San Jose Cursillo with a tax-deductible gift.',    to: 'https://www.sanjosecursillo.org/donate' },
  { label: 'Contact Us',          desc: 'Reach out with questions or to get connected.',            to: '/contact'           },
  { label: 'Newsletter & Facebook', desc: 'Sign up for our newsletter or join our private group.', to: '/contact'           },
]

function Divider() {
  return <div className="max-w-[1100px] mx-auto px-6"><hr className="border-gray-100" /></div>
}

export default function Home() {
  return (
    <div className="fade-in">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 text-center">
        <div className="max-w-[780px] mx-auto px-6">
          <p className="text-[#2D5A27] text-[14px] font-semibold uppercase tracking-[0.2em] mb-6">
            Roman Catholic Diocese of San Jose
          </p>
          <h1 className="font-['Lora'] text-[44px] md:text-[60px] font-bold text-[#1a1a1a] leading-tight mb-5">
            San Jose Cursillo
          </h1>
          <p className="font-['Lora'] italic text-[20px] md:text-[24px] text-[#2D5A27] mb-6">
            "Make a Friend · Be a Friend · Bring a Friend to Christ"
          </p>
          <p className="text-[18px] text-gray-600 leading-[1.7] mb-10">
            Welcome to the Roman Catholic Diocese of San Jose Cursillo — a lay movement
            helping people experience God's love and grow closer to Him and their community.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/about-cursillo"
              className="px-8 py-4 bg-[#2D5A27] text-white font-bold text-[17px] rounded-lg hover:bg-[#1a3a16] transition-colors min-h-[52px] flex items-center justify-center"
            >
              Learn About Cursillo
            </Link>
            <Link
              to="/weekends"
              className="px-8 py-4 border-2 border-[#2D5A27] text-[#2D5A27] font-bold text-[17px] rounded-lg hover:bg-[#2D5A27] hover:text-white transition-colors min-h-[52px] flex items-center justify-center"
            >
              View Upcoming Weekends
            </Link>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── UPCOMING WEEKENDS ────────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <h2 className="font-['Lora'] text-[28px] md:text-[34px] font-bold text-[#1a1a1a] mb-2">
            Next Cursillo Weekends
          </h2>
          <p className="text-gray-500 text-[15px] mb-8 italic">Easter is April 5, 2026</p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8 max-w-[600px]">
            {[
              { label: "Women's Weekend", dates: 'April 9–12, 2026'        },
              { label: "Men's Weekend",   dates: 'April 30 – May 3, 2026'  },
            ].map(({ label, dates }) => (
              <div key={label} className="border border-gray-200 rounded-xl p-6">
                <p className="text-[13px] font-semibold uppercase tracking-widest text-gray-400 mb-1">{label}</p>
                <p className="font-['Lora'] text-[22px] font-bold text-[#1a1a1a]">{dates}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {[
              { label: 'Current Weekends',  to: '/weekends#current'  },
              { label: 'Make My Weekend',   to: '/weekends#make'     },
              { label: 'Serve a Weekend',   to: '/weekends#serve'    },
              { label: 'Weekend Payments',  to: '/weekends#payments' },
            ].map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="px-5 py-2.5 border border-[#2D5A27] text-[#2D5A27] text-[16px] font-semibold rounded-lg hover:bg-[#2D5A27] hover:text-white transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── WHAT IS CURSILLO? ────────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-[#2D5A27] text-[13px] font-semibold uppercase tracking-[0.2em] mb-3">
                About the Movement
              </p>
              <h2 className="font-['Lora'] text-[28px] md:text-[36px] font-bold text-[#1a1a1a] mb-5">
                What is Cursillo?
              </h2>
              <p className="text-[18px] text-gray-600 leading-[1.7] mb-7">
                Cursillo is a designated Lay Movement of the Roman Catholic Church that begins
                with a three-day weekend retreat. The emphasis is to help people experience
                God's love and develop a closer personal relationship with Him, while making
                a positive difference in themselves and the world around them.
              </p>
              <Link
                to="/about-cursillo"
                className="inline-flex items-center gap-1 text-[#2D5A27] font-bold text-[17px] hover:underline"
              >
                Learn More About Cursillo →
              </Link>
            </div>

            <div className="border border-gray-200 rounded-xl p-10 text-center">
              <p className="font-['Lora'] italic text-[26px] text-[#2D5A27] font-semibold mb-3">
                "De Colores!"
              </p>
              <p className="text-gray-400 text-[15px]">The colors of the dawn</p>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── THREE PILLARS ────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <h2 className="font-['Lora'] text-[28px] md:text-[34px] font-bold text-[#1a1a1a] mb-2">
            The Three Encounters
          </h2>
          <p className="text-gray-500 text-[17px] mb-10">
            The Cursillo weekend is built around three transformative encounters.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {PILLARS.map((p) => <PillarCard key={p.title} {...p} />)}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── QUICK LINKS ──────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <h2 className="font-['Lora'] text-[28px] md:text-[34px] font-bold text-[#1a1a1a] mb-10">
            How Can We Help?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {QUICK_LINKS.map((link) => <QuickLinkCard key={link.label} {...link} />)}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── STAY IN TOUCH ────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="max-w-[680px] mx-auto px-6 text-center">
          <h2 className="font-['Lora'] text-[28px] md:text-[34px] font-bold text-[#1a1a1a] mb-4">
            Stay Connected
          </h2>
          <p className="text-[18px] text-gray-600 leading-[1.7] mb-3">
            Already made your Cursillo weekend? Stay connected with our community.
          </p>
          <p className="text-[18px] text-gray-600 leading-[1.7] mb-8">
            Contact the Communications Coordinator to sign up for our newsletter
            or private Facebook group.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#2D5A27] text-white font-bold text-[17px] rounded-lg hover:bg-[#1a3a16] transition-colors min-h-[52px]"
          >
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  )
}
