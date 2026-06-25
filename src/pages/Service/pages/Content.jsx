import React from 'react';
import { Box, Typography } from '@mui/material';
import { Quote } from 'lucide-react';
import img from './img/1110x628.png'

const ContentPage = () => {
  return (
    <div className="bg-[#1a1a1a] text-white py-12">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-sm text-gray-500 mb-8">
          <span className='text-white'>Main {"> "}</span>
          <span className='text-white'>Services {"> "}</span>
          <span className='text-white'>Rent {"> "}</span>
          <span>Furnished Apartments in Dubai</span>
        </div>
        <div className="flex flex-col gap-10">
          <p className='text-2xl font-light text-gray-500'>This response is important for our ability to learn from mistakes, but it also gives rise to self-criticism, because it is part of the threat-protection system. In other words, what keeps us safe can go too far, and keep us too safe. In fact it can trigger self-censoring.</p>
          <p className='text-2xl font-light text-gray-500'>One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all: </p>
          <p className='text-2xl font-light text-gray-500'>This response is important for our ability to learn from mistakes, but it also gives rise to self-criticism, because it is part of the threat-protection system. In other words, what keeps us safe can go too far, and keep us too safe. In fact it can trigger self-censoring.</p>
          <p className='text-2xl font-light text-gray-500'>One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all: </p>
          
          <img src={img} alt="Content" className='my-6 w-full' />
          
          <p className='text-3xl font-bold'>Methods for Everyone</p>
          <p className='text-2xl font-light text-gray-500'>Everything along the way, to and from, fascinated her: every pebble, ant, stick, leaf, blade of grass, and crack in the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken. Everything was interesting to her. She knew nothing. I knew everything…been there, done that. She was in the moment, I was in the past. She was mindful. I was mindless.</p>
          <p className='text-2xl font-light text-gray-500'>One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all: making mistakes.</p>
        </div>
        <div className="border-2 border-yellow-500 p-8 flex flex-col md:flex-row items-start gap-6 rounded-none mt-10 max-w-3xl mx-auto">
          <Quote className="text-yellow-500 w-12 h-12 flex-shrink-0" />
          <Box>
            <Typography variant="h6" className="text-white font-semibold mb-4 leading-snug">
              Our greatest weakness lies in giving up. The most certain way to succeed is always to try just one more time.
            </Typography>
            <Typography variant="subtitle1" className="text-white font-bold">
              Paul
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              Elite Author
            </Typography>
          </Box>
        </div>
      </div>
    </div>
  );
};

export default ContentPage;