import Link from "next/link";

function Header() {
  return (
    <div className="flex font-semibold justify-between pl-12 pr-2">
        <div className="flex gap-3 pt-5">
            <img src="/img/reciclaTech.png" alt="Logo ReciclaTech" className='h-8 w-8'/>  
            <h5>ReciclaTech</h5>
        </div>
      <div className="flex gap-6">  
        <div className="flex gap-3 pl-25 pt-5">
          <a href="#">Home</a>
          <a href="#">Ranking</a>
          <a href="#">Contato</a>
        </div>

          <div className="flex gap-3 pt-3">   
              <Link href="/cadastro" className='rounded-full pl-5 pr-5 pt-2 pb-2 bg-(--mintCream) border-1 border-black'>Cadastrar</Link>
              <Link href="/login" className=' text-(--mintCream) rounded-full pl-8 pr-8 pt-2 pb-2 border-1 border-black bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen)'>Login</Link>
          </div>
      </div>  
    </div>
  )
}

export default Header
