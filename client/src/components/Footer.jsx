import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#2D5A27] text-white mt-auto" aria-label="Site footer">
      <div className="max-w-[1100px] mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

          <div>
            <p className="font-['Lora'] text-[18px] font-bold mb-1">San Jose Cursillo</p>
            <p className="text-white/70 text-[15px]">P.O. Box 6648, San Jose, CA 95150</p>
            <p className="text-white/70 text-[15px]">Tax ID: #94-2734503</p>
            <p className="text-white/50 text-[14px] mt-2">© 2026 San Jose Cursillo</p>
            <p className="text-white/40 text-[13px] mt-1">
              Engineered by{' '}
              <a
                href="https://abrockenborough.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/70 underline underline-offset-2 transition-colors"
              >
                abrockenborough.dev
              </a>
            </p>
          </div>

          <nav aria-label="Footer links">
            <ul className="flex flex-col sm:flex-row gap-3 sm:gap-6 list-none p-0 m-0">
              {[
                { label: 'Donate',           href: 'https://www.sanjosecursillo.org/donate', external: true },
                { label: 'Contact Us',       to: '/contact' },
                { label: 'Weekend Payments', to: '/weekends#payments' },
              ].map(({ label, href, to, external }) =>
                external ? (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer"
                      className="text-white/80 hover:text-white text-[15px] font-semibold transition-colors">
                      {label}
                    </a>
                  </li>
                ) : (
                  <li key={label}>
                    <Link to={to}
                      className="text-white/80 hover:text-white text-[15px] font-semibold transition-colors">
                      {label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
