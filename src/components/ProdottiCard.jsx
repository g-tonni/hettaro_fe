function ProdottiCard({ image, title, span }) {
  return (
    <div
      className={`group w-full h-100 overflow-hidden rounded-4xl relative ${span ? 'col-span-2' : ''}`}
    >
      <img
        src={image}
        alt="Prodotto"
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
      />
      <div className="w-full h-full absolute flex items-end top-0 left-0 text-primary bg-secondary/40 hover:opacity-0 cursor-pointer transition-all duration-300">
        <p className="px-10 py-8 text-5xl font-semibold">{title}</p>
      </div>
    </div>
  )
}

export default ProdottiCard
