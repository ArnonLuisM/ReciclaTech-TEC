import React from 'react'

function Footer() {
  return (
    <div className='bg-(--corDoFooter)'>
       <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 text-sm text-white sm:flex-row sm:flex-wrap sm:justify-between lg:gap-12">
            <div className="mt-2 flex max-w-sm items-center gap-3">

                    <img src="/img/reciclaTech.png" alt="Logo ReciclaTech" className='h-25 w-25 mt-4 mr-4'/>
                    <div className="flex flex-col">
                        <p className='pt-3 pb-2 font-semibold text-base'>ReciclaTech</p>
                        <p>Lorem ipsum dolor sit amet consectetur</p>
                
                    </div>
            </div>
           
            <div className="flex flex-col justify-center gap-1">
                <p className='pt-3 pb-2 font-semibold text-base'>Plataforma</p>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
            </div>

            <div className="flex flex-col justify-center gap-1">
                <p href='#' className='pt-3 pb-2 font-semibold text-base'>Links</p>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
                <a href='#'>teste</a>
            </div>

            <div className="flex flex-col justify-center gap-1">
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

