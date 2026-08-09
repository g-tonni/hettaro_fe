import { useState } from 'react'
import { IoMenu } from 'react-icons/io5'

function NavbarMobile() {
  const [openMenu, setOpenMenu] = useState(false)

  return (
    <div className="w-full fixed top-0 left-0 z-1 lg:hidden">
      <div className="w-full px-10 md:px-20 py-5 flex justify-between items-center text-primary text-lg xl:text-xl backdrop-blur-sm border-b border-primary/10">
        <div>
          <img src="/logo-solo.png" alt="Logo" className="w-40" />
        </div>
        <div className="flex">
          <div
            onClick={() => {
              setOpenMenu(!openMenu)
            }}
          >
            <IoMenu
              size={30}
              className="text-primary hover:text-primary/70 cursor-pointer transition-colors duration-250"
            />
          </div>
        </div>
      </div>
      {openMenu && (
        <div className="w-full px-10 md:px-20 backdrop-blur-sm border-b border-primary/10 text-primary text-2xl">
          <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 pt-10 md:pt-20">
            I Nostri Valori
          </p>
          <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 pt-5 md:pt-7">
            La Bottega
          </p>
          <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 py-5 md:py-7">
            I Prodotti
          </p>
          <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 pt-5 md:pt-7">
            Cassetta
          </p>
          <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 pt-5 md:pt-7">
            Consegna
          </p>
          <p className="hover:text-primary/70 cursor-pointer transition-colors duration-250 pt-5 md:pt-7 pb-10 md:pb-20">
            Contatti
          </p>
        </div>
      )}
    </div>
  )
}

export default NavbarMobile
