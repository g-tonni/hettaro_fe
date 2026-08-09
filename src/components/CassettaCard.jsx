function CassettaCard({ image, title, text }) {
  return (
    <div className="bg-white rounded-4xl p-15">
      <img
        src={image}
        alt="Icona"
        className="w-30 h-30 object-contain object-left mb-30"
      />

      <p className="font-heading text-7xl pb-8">{title}</p>
      <p className="text-3xl font-extralight">{text}</p>
    </div>
  )
}

export default CassettaCard
