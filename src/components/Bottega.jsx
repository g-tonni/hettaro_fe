import { IoLocationSharp } from 'react-icons/io5'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import SmartImage from '../../../../PORTFOLIO WEB/portfolio_web/src/components/SmartImage'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const fotoBottega = [
  '/bottega0.webp',
  '/bottega1.webp',
  '/bottega2.webp',
  '/bottega3.webp',
  '/bottega4.webp',
  '/bottega5.webp',
  '/bottega6.webp',
]

function Bottega() {
  return (
    <div className="w-full px-40 flex pt-60">
      <div className="w-1/2 h-180 overflow-hidden rounded-4xl">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          speed={1000}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation
          pagination={{ clickable: true }}
          className="bottega-swiper w-full h-180 rounded-2xl overflow-hidden shadow-xl shadow-brand-dark/15 group"
        >
          {fotoBottega.map((image, i) => (
            <SwiperSlide key={i} className="h-full">
              <div className="w-full h-full overflow-hidden bg-stone-100">
                <SmartImage
                  src={image}
                  alt="Bottega"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="w-1/2 ps-20 flex items-center">
        <div>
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
