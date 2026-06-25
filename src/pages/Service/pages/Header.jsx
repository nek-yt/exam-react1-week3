import React from 'react';
import Back from './img/BackG.png';

export default function Header() {
  return (
    <div className="px-10 py-10 pt-30 bg-[#1a1a1a]">
      <div 
        className="relative bg-center bg-cover bg-no-repeat min-h-[650px] md:h-[750px] flex flex-col justify-center p-6 md:p-20" 
        style={{ backgroundImage: `url(${Back})` }}
      >
        <div className="text-white">
          <p className="text-xl font-light">Rent</p>
          <p className="text-6xl my-5">Furnished Apartments </p>
          <p className="text-6xl text-amber-400">in Dubai</p>
        </div>
      </div>
    </div>
  );
}