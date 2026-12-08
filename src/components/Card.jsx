import React from 'react'

export default function card(props) {
  return (
    <div className='w-55 h-75 overflow-hidden bg-(--mintCream) rounded-md'>
      
      <div className='flex justify-center'>
        <img src={props.img} alt={props.nome} className='w-51 h-37 mt-4 rounded-md object-cover' />
      </div>
    
    <div className="mx-3 mt-2">
        
        <div className="pb-7">
            <p className='font-semibold'>{props.nome}</p>
            <p>{props.desc}</p>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
            <p className="truncate font-semibold">{props.local}</p>
            <a href="#" className='whitespace-nowrap text-(--mintCream) rounded-full px-3 py-2 text-center border-1 border-black bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen) font-semibold'>Eu quero</a>
        </div>

    </div>    

    </div>
  )
}
