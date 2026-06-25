import React, { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import 'swiper/css';
import 'swiper/css/pagination';

const projects = [
  { id: 1, title: 'Villas', desc: 'Dubai', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer.', img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Houses', desc: 'Modern Home', text: 'Elegant architecture combined with natural elements for a luxury living experience.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Villas', desc: 'Luxury Interior', text: 'Sophisticated interior design tailored for comfort and high-end aesthetic appeal.', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Apartments', desc: 'City View', text: 'Prime location apartments with breathtaking views of the city skyline.', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800' }
];

const LatestProjects = () => {
  const [activeId, setActiveId] = useState(null);

  return (
    <Box className="bg-[#1a1a1a] p-6 md:p-16 text-white min-h-screen">
      <Box className="flex flex-col md:flex-row justify-between md:items-end mb-8 md:mb-12 gap-4">
        <Typography variant="h4" className="font-bold md:text-5xl">Latest projects</Typography>
        <Box className="flex gap-6 text-gray-400 overflow-x-auto max-w-full whitespace-nowrap scrollbar-none pb-2">
          {['All', 'Building', 'Interior', 'View all projects'].map((item) => (
            <Typography key={item} className="cursor-pointer hover:text-yellow-500 text-sm md:text-base flex-shrink-0">{item}</Typography>
          ))}
        </Box>
      </Box>

      <Swiper
        spaceBetween={20}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        breakpoints={{
          320: { slidesPerView: 1.2 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
        }}
        className="w-full h-[450px] md:h-[500px] !pb-10"
      >
        {projects.map((project) => {
          const isCurrentActive = activeId === project.id;
          
          return (
            <SwiperSlide 
              key={project.id}
              onMouseEnter={() => setActiveId(project.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => setActiveId(isCurrentActive ? null : project.id)}
              className="h-full w-full cursor-pointer select-none"
            >
              {isCurrentActive ? (
                <Box className="bg-yellow-500 text-black h-full w-full p-6 md:p-8 flex flex-col justify-between transition-all duration-300">
                  <Box>
                    <Typography variant="h4" className="font-bold mb-4 text-2xl md:text-4xl">{project.desc}</Typography>
                    <Typography className="text-sm leading-relaxed">{project.text}</Typography>
                  </Box>
                  <Button className="text-black font-bold justify-start p-0 w-max normal-case" endIcon={<ArrowForwardIosIcon sx={{ fontSize: 14 }}/>}>
                    See project
                  </Button>
                </Box>
              ) : (
                <Box 
                  className="h-full w-full bg-cover bg-center flex items-end p-6 md:p-8 transition-all duration-300 relative"
                  style={{ backgroundImage: `url(${project.img})` }}
                >
                  <Box className="absolute inset-0 bg-black/20" />
                  <Typography variant="h5" className="font-bold relative z-10 text-xl md:text-2xl">{project.title}</Typography>
                </Box>
              )}
            </SwiperSlide>
          );
        })}
      </Swiper>
    </Box>
  );
};

export default LatestProjects;