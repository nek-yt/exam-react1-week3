import React from 'react'
import Back from './img/Back.png'

export default function Header() {
  return (
    <div className='p-5 bg-[#1a1a1a] pt-30'>
      <div className="bg-center bg-cover bg-no-repeat h-[650px] text-center pt-130" style={{backgroundImage: `url(${Back})`}}>
        <p className='text-4xl text-white font-bold'>Apartments</p>
        <p className='text-4xl text-amber-400 font-bold'>in Dubai</p>
      </div>
    </div>
  )
}
