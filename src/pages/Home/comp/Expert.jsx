import React, { useState } from 'react';
import { Play } from 'lucide-react'; // Make sure you have lucide-react installed

const ExpertiseSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const thumbnail = "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop";

  return (
    <section className="bg-[#1a1a1a] text-white py-5 px-5 md:px-20">
      <div className="">

        <div className="w-[750px] mx-auto">
          <p className='text-sm font-light text-amber-400'>Our expertise</p>
          <p className='xl:text-6xl text-4xl my-5'>"The best apartment in Dubai" we will find your dream</p>
          <p className='font-light mb-10'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse nibh massa, euismod ut libero id, blandit posuere augue. Morbi porta volutpat diam egestas ultrices. Phasellus tempus fringilla neque, nec viverra orci tristique vel. In efficitur vehicula magna, varius pellentesque nisl vehicula vel. Aenean vel sem ac elit commodo finibus in nec massa. Nulla facilisi. Nulla vestibulum venenatis sollicitudin. Etiam auctor mollis justo eu tincidunt. Aliquam varius varius tortor. Cras id venenatis sem. Quisque ut risus ex. Sed et tempor massa. Praesent ac eros hendrerit, congue justo ac, molestie urna. Fusce nec neque vitae dolor dapibus elementum. Maecenas nec orci quis sem condimentum dapibus varius a lorem. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>


        <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-2xl border border-gray-800">
          {!isPlaying ? (
            <div className="relative w-full h-full cursor-pointer group" onClick={() => setIsPlaying(true)}>
              <img 
                src={thumbnail} 
                alt="Video Thumbnail" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition">
                <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition duration-300">
                  <Play size={40} className="text-black fill-black ml-1" />
                </div>
              </div>
            </div>
          ) : (
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/0e3GPea1Tyg?autoplay=1"
              title="Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;