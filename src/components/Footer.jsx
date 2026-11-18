import React from 'react'

function Footer() {
  return (
    <div className='bg-(--corDoFooter)'>
       <div className="flex flex-row pt-10 pb-15 ml-100 mr-auto text-white gap-20 align-stretch w-100 text-sm">
            <div className="flex justify-center align-center gap-1 mt-2 mr-90">

                    <img src="/img/reciclaTech.png" alt="Logo ReciclaTech" className='h-25 w-25 mt-4 mr-4'/>
                    <div className="flex flex-col">
                        <p className='pt-3 pb-2 font-semibold text-base'>ReciclaTech</p>
                        <p>Lorem ipsum dolor sit amet consectetur</p>
                
                    </div>
            </div>
           
            <div className="flex flex-col justify-center align-center gap-1 ml-4">
                <p className='pt-3 pb-2 font-semibold text-base'>Plataforma</p>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
            </div>

            <div className="flex flex-col justify-center align-center gap-1">
                <p href='#' className='pt-3 pb-2 font-semibold text-base'>Links</p>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
            </div>

            <div className="flex flex-col justify-center align-center gap-1">
                <p href='#' className='pt-3 pb-2 font-semibold text-base'>Contato</p>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
            </div>
       </div>

       <div className="mask-[linear-gradient(to_right,transparent,black_70%,transparent)] bg-white h-1 mb-5"/>

       <div className="font-semibold flex justify-center pb-2 text-white bg-(--corDoFooter2)">
            <p>ReciclaTech 2026</p>
       </div>
    </div>
  )
}

export default Footer

