import { getSession } from "@/lib/session";
import ProfileMenu from "./ProfileMenu";
import AuthLinks from "./AuthLinks";
import Link from "next/link";



async function Header() {
  const session = await getSession();

  return (
    <div className="flex flex-col items-center justify-between gap-3 px-4 font-semibold text-(--mintCream) sm:flex-row sm:pl-8 sm:pr-4 lg:pl-12 lg:pr-2">
        <div className="flex items-center gap-3 sm:pt-5">
            <img src="/img/reciclaTech.png" alt="Logo ReciclaTech" className='h-8 w-8'/>  
            <h5>ReciclaTech</h5>
        </div>
      <div className="flex flex-wrap items-center justify-center gap-4">  
        <div className="flex flex-wrap justify-center gap-3 pt-2 mr-2 sm:pl-6 sm:pt-5 lg:pl-25">
          <Link href="/">Home</Link>
          <Link href="/adote">Equipamentos</Link>
          <a href="#">Ranking</a>
          <a href="#">Contato</a>
        </div>

          {session ? <ProfileMenu/> : <AuthLinks/>}
          
      </div>  
    </div>
  )
}

export default Header
