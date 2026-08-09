function Navbar() {
  return (
    <div className="w-full px-10 md:px-20 xl:px-30 3xl:px-40 py-5 hidden lg:flex justify-between items-center fixed top-0 left-0 z-1 text-primary text-lg xl:text-xl backdrop-blur-sm border-b border-primary/10">
      <div className="flex">
        <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 me-7">
          I Nostri Valori
        </p>
        <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 me-7">
          La Bottega
        </p>
        <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 ">
          I Prodotti
        </p>
      </div>
      <div>
        <img src="/logo-solo.png" alt="Logo" className="w-40" />
      </div>
      <div className="flex">
        <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 me-7">
          Cassetta
        </p>
        <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 me-7">
          Consegna
        </p>
        <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 ">
          Contatti
        </p>
      </div>
    </div>
  )
}

export default Navbar
