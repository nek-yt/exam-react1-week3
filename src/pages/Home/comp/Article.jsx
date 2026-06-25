import React from 'react';
import { ArrowRight } from 'lucide-react';

const ArticlesSection = () => {
  return (
    <section className="bg-[#1a1a1a] text-white py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">Useful articles</h2>
          <button className="flex items-center gap-2 text-gray-400 hover:text-white transition">
            View all articles <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative h-96 overflow-hidden rounded-sm group">
            <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6" alt="Pool" className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 font-bold text-xl">Discover Architecture</div>
          </div>

          <div className="border border-yellow-600 p-8 flex flex-col justify-between h-96">
            <div>
              <p className="text-gray-500 text-sm mb-4">Jule 03, 2022</p>
              <h3 className="text-2xl font-bold mb-4">Discover Architecture</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Projects for many large domestic and foreign corporations, enterprises in many elds such</p>
            </div>
            <button className="flex items-center gap-2 font-bold text-yellow-500">
              Learn more <ArrowRight size={18} />
            </button>
          </div>

          <div className="relative h-96 overflow-hidden rounded-sm group">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" alt="Interior" className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 font-bold text-xl">Discover Architecture</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;