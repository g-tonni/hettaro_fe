function Valori({ image, title, text }) {
  return (
    <div className="valore w-full h-screen relative">
      <img
        src={image}
        alt="Immagine rappresentativa testo"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute top-0 left-0 w-full h-full flex justify-end px-40 py-100">
        <div className="bg-primary rounded-4xl w-2/5 flex justify-center items-center px-20">
          <div>
            <p className="font-heading text-6xl pb-10">{title}</p>
            <p className="text-2xl font-extralight">{text}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Valori
