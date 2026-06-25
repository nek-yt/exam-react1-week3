import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import { ChevronRight } from 'lucide-react';

export default function CardRP ({img,name,description,logic1,logic2}) {
  return (
    <Card className="max-w-sm bg-[#1a1a1a] rounded-none border border-yellow-500 shadow-none">
      <CardMedia
        component="img"
        height="300"
        image={img}
        alt="Commercial property in Abu Dhabi"
        className="h-64 object-cover"
      />
      <CardContent className="p-6">
        <Typography variant="h5" component="div" className="pb-3 font-bold mb-4">
          {name}
        </Typography>
        <Typography variant="body2" className="text-gray-400 pb-3 mb-6 leading-relaxed">
          {description}
        </Typography>
        <div className="flex items-center gap-10">
        <Button 
          variant="contained" 
          color='info'
          className="text-white normal-case p-0 hover:bg-transparent"
          onClick={logic1}
        >
          Edit
        </Button>
        <Button 
          variant="contained" 
          color='error'
          className="text-white normal-case p-0 hover:bg-transparent"
          onClick={logic2}
        >
          Delete
        </Button>
        </div>
      </CardContent>
    </Card>
  );
};