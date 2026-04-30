import { Link } from 'react-router-dom'

export default function QuickLinkCard({ label, desc, to }) {
  const isExternal = to.startsWith('http')

  const inner = (
    <div className="group border border-gray-200 rounded-xl p-6 bg-white h-full flex flex-col hover:border-[#2D5A27] transition-colors">
      <h3 className="font-['Lora'] text-[20px] font-bold text-[#1a1a1a] mb-2 group-hover:text-[#2D5A27] transition-colors">
        {label}
      </h3>
      <p className="text-[16px] text-gray-500 leading-[1.7] flex-1">{desc}</p>
      <p className="mt-4 text-[15px] font-semibold text-[#2D5A27]">
        Learn more →
      </p>
    </div>
  )

  if (isExternal) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className="block h-full" aria-label={`${label} (opens in new tab)`}>
        {inner}
      </a>
    )
  }
  return <Link to={to} className="block h-full">{inner}</Link>
}
