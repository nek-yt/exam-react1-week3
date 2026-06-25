import React from 'react';
import { Box, Typography, TextField, Button } from '@mui/material';

const ContactBanner = ({ bgImage }) => {
  return (
    <div className="bg-[#1a1a1a] p-10">
    <Box 
      className="relative w-full py-20 flex flex-col items-center justify-center"
      sx={{ 
        backgroundImage: `linear-gradient(rgba(255, 193, 7, 0.8), rgba(255, 193, 7, 0.8)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <Typography variant="body1" className="text-black font-medium mb-1">
        Do you have any questions?
      </Typography>
      <Typography variant="h2" className="text-black font-bold mb-8">
        Contact us
      </Typography>
      
      <Box className="flex w-full max-w-lg px-4">
        <TextField
          placeholder="Enter your mail"
          variant="outlined"
          fullWidth
          className="bg-white"
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
        />
        <Button 
          variant="contained" 
          className="bg-[#222222] hover:bg-[#000000] text-white px-8 rounded-none"
        >
          Send
        </Button>
      </Box>
    </Box>
    </div>
  );
};

export default ContactBanner;