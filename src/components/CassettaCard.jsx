function CassettaCard({ image, title, text }) {
  return (
    <div className="bg-white rounded-4xl p-20">
      <img
        src={image}
        alt="Icona"
        className="w-30 h-30 object-contain object-left mb-35"
      />
      <p className="font-heading text-7xl pb-10">{title}</p>
      <p className="text-4xl font-extralight">{text}</p>
    </div>
  )
}

export default CassettaCard
