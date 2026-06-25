import React from 'react';
import img1 from './img/530x302.png';
import img2 from './img/540x302.png';
import img3 from './img/540x634.png';

export default function IMG() {
  return (
    <div className="bg-[#1a1a1a] px-10 py-10">
      <div className="flex flex-col md:flex-row items-center justify-center gap-5 max-w-7xl mx-auto">
        <div className="flex flex-col gap-5 w-full md:w-1/2">
          <img className="w-full h-auto object-cover" src={img1} alt="Gallery item 1" />
          <img className="w-full h-auto object-cover" src={img2} alt="Gallery item 2" />
        </div>
        <div className="w-full md:w-1/2">
          <img className="w-full h-auto object-cover" src={img3} alt="Gallery item 3" />
        </div>
      </div>
    </div>
  );
}