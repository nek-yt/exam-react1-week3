import React from 'react';
import { Box, Typography } from '@mui/material';

const ContentSection = () => {
  return (
    <Box className="bg-[#1a1a1a] p-10">
      <Box className="max-w-4xl">
        <Typography variant="h3" className="text-white font-bold mb-6">
          Apartments
        </Typography>
        <Typography variant="body1" className="text-gray-400 mb-10 leading-relaxed">
          To and from, fascinated her: every pebble, ant, stick, leaf, blade of grass, and crack in the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken. Everything was interesting to her. She knew nothing. I knew everything...been there, done that. She was in the moment, I was in the past. She was mindful. I was mindless.
        </Typography>

        <Typography variant="h4" className="text-white font-bold mb-6">
          Everything along the way
        </Typography>
        <Typography variant="body1" className="text-gray-400 leading-relaxed">
          One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all: making mistakes.
        </Typography>
      </Box>
    </Box>
  );
};

export default ContentSection;