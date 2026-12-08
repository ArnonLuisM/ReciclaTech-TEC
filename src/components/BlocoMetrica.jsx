import React from 'react'

export default function BlocoMetrica(props) {
  return (
    <div className='flex'>
        <div className="bg-(--mintCream)/50 p-6 mr-4 rounded-md border-white border-t-2 border-b-2">
              <img src={props.img} alt="img-bloco" />
            </div>

            <div className="flex-row gap-2 w-55">
              <p className='font-semibold text-lg'>{props.titulo}</p>
              <p>{props.desc}</p>
            </div>
    </div>
  )
}
