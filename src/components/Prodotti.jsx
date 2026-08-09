import ProdottiCard from './ProdottiCard'

const listaProdotti = [
  {
    image: '/secco.JPG',
    title: 'Il Secco',
  },
  {
    image: '/formaggi.JPG',
    title: 'Formaggi freschi',
  },
  {
    image: '/affettati.JPG',
    title: 'Carne e Affettati',
  },
  {
    image: '/frutta.JPG',
    title: 'Frutta e Verdura',
  },
  {
    image: '/frutta-secca.JPG',
    title: 'Frutta Secca',
  },
  {
    image: '/creme.JPG',
    title: 'Le Creme',
  },
  {
    image: '/bevande.JPG',
    title: 'Le Bevande',
  },
  {
    image: '/pronto.JPG',
    title: 'Il Pronto',
  },
]

function Prodotti() {
  return (
    <div className="pt-60 px-40">
      <div className="flex items-end justify-between pb-20">
        <p className="font-heading text-6xl">I Nostri Prodotti</p>
        <p className="font-extralight text-2xl text-end">
          Scopri la selezione di prodotti freschi <br />
          che puoi trovare in bottega{' '}
          <span className="italic font-medium">ogni giorno</span>
        </p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {listaProdotti.map((prodotto, i) => {
          return (
            <ProdottiCard
              key={i}
              image={prodotto.image}
              title={prodotto.title}
              span={i === 3 ? true : false}
            />
          )
        })}
      </div>
    </div>
  )
}

export default Prodotti
