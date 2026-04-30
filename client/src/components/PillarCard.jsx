export default function PillarCard({ icon, title, description }) {
  return (
    <article className="border border-gray-200 rounded-xl p-8 bg-white hover:border-[#2D5A27] transition-colors">
      <div className="text-4xl mb-4" aria-hidden="true">{icon}</div>
      <h3 className="font-['Lora'] text-[20px] font-bold text-[#2D5A27] mb-3">{title}</h3>
      <p className="text-[17px] text-gray-600 leading-[1.7]">{description}</p>
    </article>
  )
}
