import React from 'react';
import { Box, Typography, TextField, Button } from '@mui/material';

const ContactSection = () => {
  return (
    <div className="bg-[#1a1a1a] px-10 pb-10">
    <Box 
      className="relative w-full py-24 px-6 flex flex-col items-center justify-center text-center overflow-hidden"
      sx={{
        backgroundImage: `linear-gradient(rgba(255, 215, 0, 0.85), rgba(255, 215, 0, 0.85)), url('https://images.unsplash.com/photo-1512453979798-5ea26e3a8904?q=80&w=2000&auto=format&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Typography variant="body1" className="font-medium text-black mb-2">
        Do you have any questions?
      </Typography>
      
      <Typography variant="h2" className="font-bold text-black mb-8" sx={{ fontSize: { xs: '2.5rem', md: '4rem' } }}>
        Contact us
      </Typography>

      <div className="flex w-full max-w-md bg-white rounded-md shadow-lg overflow-hidden">
        <TextField
          variant="standard"
          placeholder="Enter your mail"
          InputProps={{ disableUnderline: true }}
          className="flex-1 px-4 py-2"
          sx={{ '& .MuiInputBase-input': { padding: '10px' } }}
        />
        <Button 
          variant="contained" 
          className="bg-[#1a1a1a] hover:bg-black rounded-none px-8"
        >
          Send
        </Button>
      </div>
    </Box>
    </div>
  );
};

export default ContactSection;