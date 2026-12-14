import React from 'react'

export default function BlocoExemplos(props) {
  return (
    <div>
        <div className="flex w-full max-w-150 items-stretch gap-3 rounded-md bg-(--jadeGreen) p-3 text-(--mintCream) sm:gap-4 sm:p-4">
                  <div className="flex min-w-0 flex-1 flex-col justify-between font-semibold">
                    
                    <ul className="mt-8 flex list-disc flex-col gap-5 pl-5 text-base marker:text-white sm:text-lg md:mt-12 md:gap-6 lg:mt-22 lg:gap-7 lg:text-xl">
                      <li>{props.ex1}</li>
                      <li>{props.ex2}</li>
                      <li>{props.ex3}</li>
                      <li>{props.ex4}</li>
                    </ul>

                    <a href="#" className='w-30 rounded-full border-1 border-black bg-(--mintCream) px-4 py-2 text-center text-black'>Saiba mais</a>
                  </div>

                  <div className="h-72 w-[45%] shrink-0 overflow-hidden rounded-md sm:h-96 md:h-120 md:w-3/5 lg:h-150 lg:w-100">
                    <img src={props.img} alt="exemplo-img" className='h-full w-full object-cover'/>
                  </div>
              </div>
    </div>
  )
}
