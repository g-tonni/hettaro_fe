function Consegna() {
  return (
    <div className="bg-secondary text-primary px-40 py-15 flex justify-between items-center">
      <p className="text-4xl font-extralight">
        Preferisci scegliere i tuoi prodotti uno ad uno? Nessun problema. <br />
        Effettuiamo{' '}
        <span className="italic font-medium">consegne a domicilio</span> su
        misura per tutta la tua spesa.
      </p>
      <button className="rounded-full bg-transparent border-3 border-primary font-semibold text-primary text-2xl px-15 py-4 hover:bg-primary hover:text-secondary cursor-pointer transition-colors duration-200">
        CONTATTACI
      </button>
    </div>
  )
}

export default Consegna
