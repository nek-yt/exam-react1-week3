import React from 'react';
import { Box, Typography, Paper, TextField, Button, Grid } from '@mui/material';

const ContactForm = () => {
  return (
    <Box className="bg-[#1a1a1a] p-12">
      <Box className="max-w-6xl mx-auto">
        <Typography variant="h4" className="text-white font-bold mb-10">
          Be in touch with us
        </Typography>

        <Box component="form" noValidate autoComplete="off">
          <Grid container spacing={3} className="mb-6">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Name"
                variant="outlined"
                className="bg-[#2a2a2a]"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    '& fieldset': { borderColor: '#444' },
                    '&:hover fieldset': { borderColor: '#666' },
                    '&.Mui-focused fieldset': { borderColor: '#ffcc00' },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Email *"
                variant="outlined"
                className="bg-[#2a2a2a]"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    '& fieldset': { borderColor: '#444' },
                    '&:hover fieldset': { borderColor: '#666' },
                    '&.Mui-focused fieldset': { borderColor: '#ffcc00' },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Subject"
                variant="outlined"
                className="bg-[#2a2a2a]"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    '& fieldset': { borderColor: '#444' },
                    '&:hover fieldset': { borderColor: '#666' },
                    '&.Mui-focused fieldset': { borderColor: '#ffcc00' },
                  },
                }}
              />
            </Grid>
          </Grid>

          <TextField
            fullWidth
            multiline
            rows={6}
            placeholder="Message *"
            variant="outlined"
            className="bg-[#2a2a2a] mb-6"
            sx={{
              '& .MuiOutlinedInput-root': {
                color: 'white',
                '& fieldset': { borderColor: '#444' },
                '&:hover fieldset': { borderColor: '#666' },
                '&.Mui-focused fieldset': { borderColor: '#ffcc00' },
              },
            }}
          />

          <Button
            variant="contained"
            className="bg-[#ffcc00] hover:bg-[#e6b800] text-black font-bold py-3 px-8 rounded-none"
            sx={{ boxShadow: 'none', '&:hover': { boxShadow: 'none' } }}
          >
            SUBMIT
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactForm;