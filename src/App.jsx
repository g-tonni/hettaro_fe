import NavbarMobile from './components/NavbarMobile'
import Navbar from './components/Navbar'
import Header from './components/Header'
import Filosofia from './components/Filosofia'
import Valori from './components/Valori'
import Bottega from './components/Bottega'
import Prodotti from './components/Prodotti'
import Cassetta from './components/Cassetta'
import Consegna from './components/Consegna'

const valoriSezioni = [
  {
    image: '/valori.webp',
    title: 'I Nostri Valori',
    text: (
      <>
        La nostra avventura inizia ogni mattina presto, tra i filari delle
        campagne laziali. Selezioniamo solo ciò che è al picco della maturazione
        dai nostri agricoltori e allevatori di fiducia, artigiani che
        condividono la nostra stessa filosofia:{' '}
        <span className="italic font-medium">il biologico vero</span>, quello
        senza compromessi.
      </>
    ),
  },
  {
    image: '/campo.webp',
    title: 'Dal Campo al Banco',
    text: (
      <>
        Molto di ciò che vedi esposto proviene dal nostro{' '}
        <span className="italic font-medium">orto di famiglia</span>, quello che
        mio padre cura con dedizione da decenni. È lì che abbiamo imparato il
        rispetto per le stagioni e il valore della terra non trattata.
      </>
    ),
  },
  {
    image: '/tavole.webp',
    title: 'Radici laziali, tavole romane',
    text: (
      <>
        Portiamo nel cuore di Roma l'orgoglio della nostra terra. Che sia per la
        spesa di ogni giorno o per un calice al tramonto, garantiamo che ogni
        sapore conservi ancora il{' '}
        <span className="italic font-medium">
          profumo della campagna laziale
        </span>{' '}
        all'alba.
      </>
    ),
  },
]

function App() {
  return (
    <>
      <NavbarMobile />
      <Navbar />
      <Header />
      <Filosofia />
      <section className="stack">
        {valoriSezioni.map((valore, i) => {
          return (
            <Valori
              key={i}
              image={valore.image}
              title={valore.title}
              text={valore.text}
            />
          )
        })}
      </section>
      <Bottega />
      <Prodotti />
      <Cassetta />
      <Consegna />
      <div className="py-60 text-4xl font-bold">Ciao</div>
    </>
  )
}

export default App
