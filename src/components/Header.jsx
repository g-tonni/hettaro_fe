function Header() {
  return (
    <div className="h-screen w-full overflow-hidden relative">
      <img
        src="/header-img.webp"
        alt="Immagine di sfondo"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute w-full bottom-0 left-0 flex justify-center md:justify-start lg:justify-between items-end px-10 md:px-20 xl:px-30 3xl:px-40 pb-20 md:pb-20 xl:pb-30 3xl:pb-40">
        <img
          src="/logo.png"
          alt="Logo Hettaro"
          className="w-80 md:w-100 xl:w-120"
        />
        <p className="text-end text-3xl xl:text-4xl 3xl:text-5xl text-logo hidden lg:block">
          Dalla nostra terra, <br /> ogni giorno sulla tua tavola
        </p>
      </div>
    </div>
  )
}

export default Header
