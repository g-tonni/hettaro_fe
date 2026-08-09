import CassettaCard from './CassettaCard'

const vantaggi = [
  {
    image: '/sacchetto.png',
    title: 'Cosa trovi',
    text: '5 kg di frutta e verdura mista, 100% Laziale.',
  },
  {
    image: '/vantaggi.png',
    title: 'I Vantaggi',
    text: 'Prezzo fisso. Massima freschezza. Zero pensieri.',
  },
  {
    image: '/dove.png',
    title: 'Dove vuoi',
    text: 'Ritira in Bottega o ricevi comodamente a casa.',
  },
]

function Cassetta() {
  return (
    <div className="px-40 pt-60 pb-40">
      <p className="font-heading text-7xl pb-20 leading-[1.3]">
        Non hai tempo di scegliere? <br />
        Ci pensiamo noi.
      </p>
      <div className="flex items-end justify-between pb-25">
        <p className="text-4xl font-extralight">
          Ogni giorno componiamo una{' '}
          <span className="font-medium italic">cassetta</span> con <br />i
          prodotti più freschi e maturi del momento
        </p>
        <button className="rounded-full bg-secondary border-3 border-secondary font-semibold text-primary text-2xl px-15 py-4 hover:bg-transparent hover:text-secondary cursor-pointer transition-colors duration-200">
          ORDINA ORA
        </button>
      </div>
      <div className="grid grid-cols-3 gap-6">
        {vantaggi.map((vantaggio, i) => {
          return (
            <CassettaCard
              key={i}
              image={vantaggio.image}
              title={vantaggio.title}
              text={vantaggio.text}
            />
          )
        })}
      </div>
    </div>
  )
}

export default Cassetta
