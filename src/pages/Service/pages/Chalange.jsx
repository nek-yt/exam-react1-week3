import React from 'react';
import { Box, Typography, Container, List, ListItem, ListItemText } from '@mui/material';

const ChallengePage = () => {
  return (
    <Box className="bg-[#1a1a1a] text-gray-400 py-16">
      <Container maxWidth="md">
        <Box className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center">
          <Box>
            <Typography variant="h3" className="text-yellow-500 font-bold">20</Typography>
            <Typography variant="body2" className="text-white">YEARS<br />WORKING</Typography>
          </Box>
          <Box>
            <Typography variant="h3" className="text-yellow-500 font-bold">7</Typography>
            <Typography variant="body2" className="text-white">TALENTED<br />MANAGERS</Typography>
          </Box>
          <Box>
            <Typography variant="h3" className="text-yellow-500 font-bold">100+</Typography>
            <Typography variant="body2" className="text-white">COMPLITLY<br />PROJECTS</Typography>
          </Box>
        </Box>

        <Typography variant="h4" className="text-white font-bold mb-6">Challenge</Typography>
        
        <Typography variant="body1" className="mb-6 leading-relaxed">
          To and from, fascinated her: every pebble, ant, stick, leaf, blade of grass, and crack in the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken. Everything was interesting to her. She knew nothing. I knew everything...been there, done that. She was in the moment, I was in the past. She was mindful. I was mindless.
        </Typography>

        <Typography variant="h6" className="text-white font-bold mb-4">Everything along the way</Typography>
        
        <Typography variant="body1" className="mb-10 leading-relaxed">
          One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all: making mistakes.
        </Typography>

        <Box className="border-t border-gray-600 my-10" />

        <List>
          {[
            "Everything along the way, to and from, fascinated her: every pebble, ant, stick, leaf, blade of grass, and crack in the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken.",
            "Everything was interesting to her. She knew nothing. I knew everything...been there, done that. She was in the moment, I was in the past. She was mindful. I was mindless.",
            "One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule.",
            "We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all: making mistakes."
          ].map((text, index) => (
            <ListItem key={index} className="items-start px-0">
              <span className="mr-4 text-white">•</span>
              <ListItemText 
                primary={text} 
                primaryTypographyProps={{ className: "text-gray-400" }} 
              />
            </ListItem>
          ))}
        </List>
      </Container>
    </Box>
  );
};

export default ChallengePage;