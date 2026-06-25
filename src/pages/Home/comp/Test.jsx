import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  { name: 'Paul', role: 'Owner in Paul.com', text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.', img: 'https://i.pravatar.cc/150?u=1' },
  { name: 'Robert', role: 'Founder in Apple inc.', text: 'Founded in 2007, Sparch is specializing in providing innovative services such as website design, brand identity and marketing', img: 'https://i.pravatar.cc/150?u=2' },
  { name: 'Sarah', role: 'CEO in Tech', text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.', img: 'https://i.pravatar.cc/150?u=3' },
  { name: 'Paul', role: 'Owner in Paul.com', text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.', img: 'https://i.pravatar.cc/150?u=1' },
  { name: 'Robert', role: 'Founder in Apple inc.', text: 'Founded in 2007, Sparch is specializing in providing innovative services such as website design, brand identity and marketing', img: 'https://i.pravatar.cc/150?u=2' },
  { name: 'Sarah', role: 'CEO in Tech', text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.', img: 'https://i.pravatar.cc/150?u=3' }
];

const Testimonials = () => {
  return (
    <div className="bg-[#1a1a1a] py-10 px-6">
      <Swiper
        modules={[Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        breakpoints={{ 768: { slidesPerView: 2 } }}
        className="max-w-8xl"
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="border border-yellow-600 p-8 relative min-h-[300px] flex flex-col">
              <img src={item.img} alt={item.name} className="w-16 h-16 rounded-full absolute -top-8 left-8 border-4 border-[#1a1a1a]" />
              <Quote className="absolute top-8 right-8 text-yellow-500" size={40} />
              <div className="mt-8">
                <h3 className="text-white text-xl font-bold">{item.name}</h3>
                <p className="text-yellow-600 text-sm mb-4">{item.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Testimonials;