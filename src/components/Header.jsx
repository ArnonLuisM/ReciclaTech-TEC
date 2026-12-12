import Link from "next/link";

function Header() {
  return (
    <div className="flex flex-col items-center justify-between gap-3 px-4 font-semibold text-(--mintCream) sm:flex-row sm:pl-8 sm:pr-4 lg:pl-12 lg:pr-2">
        <div className="flex items-center gap-3 sm:pt-5">
            <img src="/img/reciclaTech.png" alt="Logo ReciclaTech" className='h-8 w-8'/>  
            <h5>ReciclaTech</h5>
        </div>
      <div className="flex flex-wrap items-center justify-center gap-4">  
        <div className="flex flex-wrap justify-center gap-3 pt-2 sm:pl-6 sm:pt-5 lg:pl-25">
          <a href="#">Home</a>
          <a href="#">Ranking</a>
          <a href="#">Contato</a>
        </div>

          <div className="flex gap-3 pt-2 text-black sm:pt-3">   
              <a href="#" className='rounded-full pl-5 pr-5 pt-2 pb-2 bg-(--mintCream) border-1 border-black'>Cadastrar</a>
              <a href="#" className=' text-(--mintCream) rounded-full pl-8 pr-8 pt-2 pb-2 border-1 border-black bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen)'>Login</a>
          </div>
      </div>  
    </div>
  )
}

export default Header
