import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const GREEN = '#2D5A27'

const WEEKENDS_DROPDOWN = [
  { label: 'Current Weekends',  to: '/weekends#current'  },
  { label: 'Upcoming Weekends', to: '/weekends#upcoming' },
  { label: 'Make My Weekend',   to: '/weekends#make'     },
  { label: 'Serve a Weekend',   to: '/weekends#serve'    },
  { label: 'Packing List',      to: '/weekends#packing'  },
  { label: 'Weekend Payments',  to: '/weekends#payments' },
]

const NAV_LINKS = [
  { label: 'Home',           to: '/'               },
  { label: 'About Cursillo', to: '/about-cursillo'  },
  { label: 'Weekends',       to: '/weekends', dropdown: WEEKENDS_DROPDOWN },
  { label: 'Community',      to: '/community'       },
  { label: 'Resources',      to: '/resources'       },
  { label: 'About Us',       to: '/about'           },
  { label: 'Contact Us',     to: '/contact'         },
]

function ChevronIcon({ open }) {
  return (
    <svg
      className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

export default function NavBar() {
  const [mobileOpen, setMobileOpen]     = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const location = useLocation()
  const navRef   = useRef(null)

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [location.pathname, location.hash])

  useEffect(() => {
    function onOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDropdown(null)
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  function isActive(to) {
    if (to === '/') return location.pathname === '/'
    return location.pathname.startsWith(to.split('#')[0])
  }

  return (
    <nav ref={navRef} className="sticky top-0 z-50 bg-white border-b border-gray-200" aria-label="Main navigation">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            className="font-['Lora'] text-[#2D5A27] text-[20px] font-bold tracking-wide shrink-0"
            aria-label="San Jose Cursillo home"
          >
            San Jose Cursillo
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to)

              if (link.dropdown) {
                const isOpen = openDropdown === link.label
                return (
                  <div key={link.label} className="relative">
                    <button
                      onClick={() => setOpenDropdown(isOpen ? null : link.label)}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      className={`flex items-center gap-1 px-3 py-2 rounded-md text-[15px] font-semibold transition-colors
                        ${active ? 'text-[#2D5A27]' : 'text-gray-600 hover:text-[#2D5A27]'}`}
                    >
                      {link.label}
                      <ChevronIcon open={isOpen} />
                    </button>

                    {isOpen && (
                      <div className="absolute top-[calc(100%+4px)] left-0 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50 slide-down">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.label}
                            to={item.to}
                            className="block px-4 py-2.5 text-[15px] font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#2D5A27] transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`px-3 py-2 rounded-md text-[15px] font-semibold transition-colors
                    ${active ? 'text-[#2D5A27]' : 'text-gray-600 hover:text-[#2D5A27]'}`}
                >
                  {link.label}
                </Link>
              )
            })}

            <a
              href="https://www.sanjosecursillo.org/donate"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 px-5 py-2 bg-[#2D5A27] text-white text-[15px] font-bold rounded-lg hover:bg-[#1a3a16] transition-colors min-h-[40px] flex items-center"
            >
              Donate
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="lg:hidden p-2 text-gray-600 rounded-md hover:bg-gray-100 transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out
          ${mobileOpen ? 'max-h-[700px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="border-t border-gray-100 px-5 pt-3 pb-5 space-y-0.5">
          {NAV_LINKS.map((link) => (
            <div key={link.label}>
              <Link
                to={link.to}
                className={`block px-3 py-3 text-[17px] font-semibold rounded-lg transition-colors
                  ${isActive(link.to) ? 'text-[#2D5A27] bg-green-50' : 'text-gray-700 hover:bg-gray-50 hover:text-[#2D5A27]'}`}
              >
                {link.label}
              </Link>
              {link.dropdown && (
                <div className="ml-3 space-y-0.5">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="block px-3 py-2.5 text-[15px] text-gray-500 hover:text-[#2D5A27] hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a
            href="https://www.sanjosecursillo.org/donate"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 px-4 py-3 bg-[#2D5A27] text-white text-[17px] font-bold text-center rounded-lg hover:bg-[#1a3a16] transition-colors"
          >
            Donate
          </a>
        </div>
      </div>
    </nav>
  )
}
