import React from 'react'
import { useNavigate } from 'react-router'

export default function Navbar() {
  const nav = useNavigate()
  return (
    <div className='flex flex-wrap justify-center bg-amber-200 text-purple-800 hover:text-emerald-700 tracking-widest'>
      <a onClick={()=>nav('/agregar')}><p className='text-2xl mr-5'>agregar producto</p></a>
      <a onClick={()=>nav('/')}><p className='text-3xl '>catalogo</p></a>
      <a onClick={()=>nav('/carrito')}><p className='text-2xl ml-5'>carrito de compras</p></a>
    </div>
  )
}
