import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const PropertyCard = ({ image, title, description }) => {
  return (
    <Card 
      sx={{ 
        maxWidth: 345, 
        backgroundColor: '#222222', 
        borderRadius: 0, 
        border: '1px solid #ffd700',
        boxShadow: 'none'
      }}
      className='hover:bg-yellow-500 hover:text-black'
    >
      <CardMedia
        component="img"
        height="300"
        image={image}
        alt={title}
      />
      <CardContent sx={{ p: 3 }}>
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ color: 'white', fontWeight: 'bold', mb: 2 }}
        >
          {title}
        </Typography>
        <Typography 
          variant="body2" 
          sx={{ color: '#aaaaaa', mb: 3, lineHeight: 1.6 }}
        >
          {description}
        </Typography>
        <Button 
          variant="text" 
          endIcon={<ChevronRightIcon />}
          sx={{ 
            color: 'white', 
            textTransform: 'none', 
            p: 0, 
            '&:hover': { backgroundColor: 'transparent' } 
          }}
        >
          Learn more
        </Button>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;