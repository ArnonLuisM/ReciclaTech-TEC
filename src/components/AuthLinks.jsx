import React from 'react'

export default function AuthLinks() {
  return (
    <div>
        <div className="flex gap-3 pt-2 text-black sm:pt-3">
            <a href="/cadastro" className='rounded-full pl-5 pr-5 pt-2 pb-2 bg-(--mintCream) border-1 border-black'>Cadastrar</a>
            <a href="/login" className=' text-(--mintCream) rounded-full pl-8 pr-8 pt-2 pb-2 border-1 border-black bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen)'>Login</a>
        </div>
    </div>
  )
}
