import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { Box, Typography, Button } from '@mui/material';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import img1 from './img/Group 155 (1).png'
import img2 from './img/Group 155 (2).png'
import img3 from './img/Group 155.png'


const CategoryCard = ({ title, description, image }) => (
  <Box className="relative overflow-hidden group cursor-pointer" sx={{ height: '400px', width: '100%' }}>
    <Box component="img" src={image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    <Box className="absolute inset-0 bg-yellow-500 flex flex-col justify-center p-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
      <Typography variant="h4" className="text-white font-bold mb-4">{title}</Typography>
      <Typography variant="body2" className="text-gray-200 mb-6">{description}</Typography>
      <Button variant="text" className="text-yellow-400 justify-start p-0 font-bold">Learn more →</Button>
    </Box>
    <Typography variant="h4" className="absolute bottom-10 left-10 text-white font-bold transition-opacity duration-300 group-hover:opacity-0">
      {title}
    </Typography>
  </Box>
);

const ApartmentSwiper = () => {
  const data = [
    { title: 'Townhouse', description: 'Luxury living in the heart of the city.', image: img1 },
    { title: 'Villa', description: 'Experience serenity with private pools.', image: img2 },
    { title: 'Commercial', description: 'Prime office spaces for your business.', image: img3 },
    { title: 'Apartments', description: 'Modern design meets urban comfort.', image: img1 },
    { title: 'Townhouse', description: 'Luxury living in the heart of the city.', image: img2 },
    { title: 'Villa', description: 'Experience serenity with private pools.', image: img3 },
    { title: 'Commercial', description: 'Prime office spaces for your business.', image: img1 },
  ];

  return (
    <Box className="bg-[#1a1a1a] py-16 px-10">
      <Typography variant="h3" className="text-white text-center font-bold mb-2">All Apartments</Typography>
      <Typography variant="h4" className="text-white text-center font-bold mb-10">Category</Typography>
      
      <Swiper modules={[Navigation, Pagination]} spaceBetween={20} slidesPerView={4} navigation pagination={{ clickable: true }}>
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <CategoryCard {...item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default ApartmentSwiper;