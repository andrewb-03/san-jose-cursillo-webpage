export default function PageHero({ label, title, subtitle }) {
  return (
    <div className="border-b border-gray-100 py-12 md:py-16">
      <div className="max-w-[1100px] mx-auto px-6">
        {label && (
          <p className="text-[#2D5A27] text-[13px] font-semibold uppercase tracking-[0.2em] mb-3">
            {label}
          </p>
        )}
        <h1 className="font-['Lora'] text-[36px] md:text-[48px] font-bold text-[#1a1a1a] leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[18px] text-gray-500 mt-4 max-w-[680px] leading-[1.7]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
