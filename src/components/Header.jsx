function Header() {
  return (
    <div className="h-screen w-full overflow-hidden relative">
      <img
        src="/header-img.webp"
        alt="Immagine di sfondo"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute w-full bottom-0 left-0 flex justify-between items-end px-40 pb-40">
        <img src="/logo.png" alt="Logo Hettaro" className="w-120" />
        <p className="text-end text-5xl text-logo">
          Dalla nostra terra, <br /> ogni giorno sulla tua tavola
        </p>
      </div>
    </div>
  )
}

export default Header
