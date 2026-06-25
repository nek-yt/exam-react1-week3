import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

const ContactSection = () => {
  return (
    <Box className="bg-[#1a1a1a] py-16 px-6">
      <Box className="max-w-8xl mx-auto">
        <Typography variant="h4" className="text-white font-bold mb-8">
          Contact
        </Typography>

        <Box className="relative w-full h-[650px]">
          <iframe
            src="https://yandex.com/map-widget/v1/?ll=55.2708%2C25.2048&z=12"
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen={true}
            style={{ position: 'relative' }}
            title="Yandex Map"
          />
          <Paper 
            elevation={0} 
            className="absolute top-10 left-10 bg-[#2a2a2a] p-8 w-80 text-white rounded-none"
          >
            <Typography variant="h6" className="text-yellow-500 font-bold mb-4">
              Dubai, UAE
            </Typography>
            <Typography variant="body2" className="text-gray-400 mb-6">
              269 King Str, 05th Floor, Utral Hosue Building, Dubai, VIC 3000, UAE.
            </Typography>
            
            <Typography variant="h6" className="font-bold mb-4">
              +99 (0) 344 956 4050
            </Typography>
            
            <Typography variant="body2" className="mb-1">
              <span className="font-bold">Email:</span> info@sparch.co
            </Typography>
            <Typography variant="body2" className="mb-1">
              <span className="font-bold">Follow us:</span>
            </Typography>
            <Typography variant="body2" className="mt-4">
              <span className="font-bold">Work Hours:</span> Monday - Friday : 08h00 - 17h30
            </Typography>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactSection;