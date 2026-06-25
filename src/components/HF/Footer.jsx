import React from 'react';
import { Facebook, Twitter, YouTube, Instagram, LinkedIn } from '@mui/icons-material';

const footerData = {
  buy: ["Apartment in Dubai", "House in Dubai", "Apartments in Dubai", "Loft in Dubai", "Penthouse in Dubai", "Villa in Dubai"],
  services: ["Property management in Dubai, UAE", "Sell property in Dubai, UAE", "Rent property in Dubai, UAE", "Investments in Dubai, UAE", "Real estate for cryptocurrency in Dubai", "Moving to Dubai, UAE"],
  information: ["Video", "Podcasts", "Laws", "Questions and answers", "Books", "Articles"],
  about: ["Jobs", "Story", "Licenses", "Why are we", "Real estate agency"]
};

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-[#a3a3a3] pt-16 pb-8 px-6 md:px-12">
      <div className="flex justify-center mb-16">
        <div className="flex items-center gap-2">
          <div className="w-1 h-12 bg-yellow-400" />
          <div>
            <h2 className="text-white text-2xl font-bold leading-none">DubaiRealty</h2>
            <p className="text-white text-sm">Real Estate</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
        {Object.entries(footerData).map(([key, items]) => (
          <div key={key}>
            <h3 className="text-white font-bold mb-6 capitalize">{key.replace('_', ' ')}</h3>
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item} className="hover:text-yellow-400 cursor-pointer text-sm">{item}</li>
              ))}
            </ul>
          </div>
        ))}
        
        <div>
          <h3 className="text-white font-bold mb-6">Contact</h3>
          <p className="text-sm mb-4">964 Worthington Drive<br />Dubai, UAE</p>
          <p className="text-sm mb-6">dubairealty@mail.com</p>
          <button className="bg-yellow-400 text-black px-4 py-2 font-bold text-sm hover:bg-yellow-500 transition-colors">
            Book a consultation
          </button>
        </div>
      </div>

      <div className="border-t border-[#333] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm">Copyright © 2022 Dubai Realty</p>
        <div className="flex gap-4">
          <Facebook className="cursor-pointer hover:text-white" />
          <Twitter className="cursor-pointer hover:text-white" />
          <YouTube className="cursor-pointer hover:text-white" />
          <Instagram className="cursor-pointer hover:text-white" />
          <LinkedIn className="cursor-pointer hover:text-white" />
        </div>
      </div>
    </footer>
  );
}