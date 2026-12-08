import React from 'react'

export default function Informativo(props) {
  return (
    <div className=''> 


      <div className="bg-(--mintCream)/50 border-white border-l-2 border-r-2 w-80 h-105 mt-15 rounded-md overflow-hidden flex-row justify-items-center content-center">
        <img src={props.img} alt="img. informativo" className='w-62 rounded-md'/>
        
        <div className="mt-5 ml-5 text-(--mintCream)">  
          <p className='font-bold text-xl'>{props.titulo}</p>
          <p className='mt-3'>{props.desc}</p>
        </div>
      </div>


    </div>
  )
}
