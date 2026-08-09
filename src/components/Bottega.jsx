import { IoLocationSharp } from 'react-icons/io5'

function Bottega() {
  return (
    <div className="w-full px-40 flex py-60 bg-secondary">
      <div className="w-1/2 h-200 overflow-hidden rounded-4xl">
        <img
          src="/bottega.JPG"
          alt="Vetrina bottega"
          className="w-full h-full object-center object-cover"
        />
      </div>
      <div className="w-1/2 ps-20 flex items-center text-primary">
        <div className="">
          <p className="font-heading text-7xl pb-15">La Bottega</p>
          <p className="font-extralight text-2xl pb-15">
            Il punto di riferimento per chi cerca la spesa vera. Qui la terra
            laziale entra in città ogni mattina: tra cassette di verdura fresca,
            formaggi a latte crudo e il profumo delle tielle appena sfornate, ti
            aiutiamo a riscoprire il gusto delle cose buone, da portare sulla
            tua tavola.
          </p>
          <div className="flex items-center">
            <IoLocationSharp size={32} className="me-4" />
            <p className="text-3xl">Via Monti di Creta, 12</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Bottega
