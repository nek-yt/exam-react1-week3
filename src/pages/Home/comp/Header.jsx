import React from 'react'
import Back from './img/Back.png'
import { Box, Typography, Button, Stack } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function Header() {
  return (
    <div className="bg-[#1a1a1a] p-4 md:p-7 relative pt-16 md:pt-30">
      <div 
        className='bg-center bg-cover bg-no-repeat min-h-[650px] md:h-[750px] bg-[#1a1a1a] relative flex flex-col justify-between p-6 md:p-0' 
        style={{backgroundImage: `url(${Back})`}}
      >

        <div className="text-white mx-auto md:ml-80 border-2 border-amber-400 p-6 md:p-5 w-full max-w-[550px] md:relative md:top-50 mt-12 md:mt-0 bg-black/40 md:bg-transparent backdrop-blur-xs md:backdrop-blur-none">
          <p className='font-light mb-2 md:mb-4 text-sm md:text-base'>Lorem ipsum</p>
          <p className='text-4xl md:text-7xl font-bold md:font-normal leading-tight'>Welcome home</p>
          <p className='text-4xl md:text-7xl font-bold md:font-normal leading-tight'><span className='text-amber-300'>to </span> luxury</p>
          <p className='font-light mt-4 text-sm md:text-base border-b border-amber-400 w-max pb-1 cursor-pointer hover:text-amber-300 transition-colors'>Book a consultation</p>
        </div>

        <Stack 
          direction={{ xs: 'row', md: 'column' }} 
          spacing={2.5} 
          className="text-white drop-shadow-md absolute md:right-10 right-1/2 translate-x-1/2 md:translate-x-0 top-6 md:top-40 justify-center w-max"
        >
          <FacebookIcon className="cursor-pointer hover:text-[#FFB800] transition-colors" sx={{ fontSize: 20 }} />
          <TwitterIcon className="cursor-pointer hover:text-[#FFB800] transition-colors" sx={{ fontSize: 20 }} />
          <YouTubeIcon className="cursor-pointer hover:text-[#FFB800] transition-colors" sx={{ fontSize: 20 }} />
          <InstagramIcon className="cursor-pointer hover:text-[#FFB800] transition-colors" sx={{ fontSize: 20 }} />
          <LinkedInIcon className="cursor-pointer hover:text-[#FFB800] transition-colors" sx={{ fontSize: 20 }} />
        </Stack>

        <div className="bg-[#1a1a1a]/95 md:bg-[#1a1a1a] md:absolute bottom-0 right-0 md:right-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 md:gap-10 w-full md:w-auto mt-8 md:mt-0">
          <div className="flex items-center gap-5 text-white p-4 md:p-7 border-b sm:border-b-0 sm:border-r border-neutral-800 md:border-0">
            <p className='text-4xl md:text-6xl text-amber-400 font-bold'>01</p>
            <div>
              <p className='text-lg md:text-2xl font-medium'>Lorem Ipsum</p>
              <p className='text-sm md:text-lg text-gray-400'>Dolorem apset</p>
            </div>
          </div>
          
          <div className="flex items-center gap-5 text-white p-4 md:p-7 border-b sm:border-b-0 sm:border-r border-neutral-800 md:border-0">
            <p className='text-4xl md:text-6xl font-bold text-gray-300'>02</p>
            <div>
              <p className='text-lg md:text-2xl font-medium'>Lorem Ipsum</p>
              <p className='text-sm md:text-lg text-gray-400'>Dolorem apset</p>
            </div>
          </div>
          
          <div className="flex items-center gap-5 text-white p-4 md:p-7">
            <p className='text-4xl md:text-6xl font-bold text-gray-300'>03</p>
            <div>
              <p className='text-lg md:text-2xl font-medium'>Lorem Ipsum</p>
              <p className='text-sm md:text-lg text-gray-400'>Dolorem apset</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}