import React from 'react'

export default function Informativo(props) {
  return (
    <div className=''> 


      <div className="mt-6 h-auto min-h-105 w-full max-w-80 overflow-hidden rounded-md border-white border-l-2 border-r-2 bg-(--mintCream)/50 content-center justify-items-center sm:mt-15">
        <img src={props.img} alt="img. informativo" className='w-[calc(100%-2.5rem)] max-w-62 rounded-md'/>
        
        <div className="mt-5 ml-5 text-(--mintCream)">  
          <p className='font-bold text-xl'>{props.titulo}</p>
          <p className='mt-3'>{props.desc}</p>
        </div>
      </div>


    </div>
  )
}
