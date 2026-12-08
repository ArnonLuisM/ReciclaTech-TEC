import React from 'react'

export default function BlocoMetrica(props) {
  return (
    <div className='flex w-full max-w-sm items-center gap-4'>
        <div className="shrink-0 rounded-md border-white border-t-2 border-b-2 bg-(--mintCream)/50 p-4 sm:p-6">
              <img src={props.img} alt="img-bloco" />
            </div>

            <div className="min-w-0 flex-1">
              <p className='font-semibold text-lg'>{props.titulo}</p>
              <p>{props.desc}</p>
            </div>
    </div>
  )
}
