import React from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const faqData = [
  {
    title: "The largest and oldest Quotations Page on the Web with about 30 categories",
    content: "Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, sit amet pellentesque neque est id tortor. In egestas, erat a dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus. Aenean a scelerisque nisi. Nullam pretium fermentum nunc, feugiat placerat urna rutrum eget. Nullam mattis justo consequat risus. Donec imperdiet enim id efficitur pharetra. Nam sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt auctor. Quisque accumsan pretium tincidunt. Etiam viverra ultrices est vitae suscipit. Pellentesque elementum purus non nisl pharetra consequat. Nunc in venenatis orci."
  },
  {
    title: "A huge collection of inspirational quotes, thoughts of greatest minds in history",
    content: "Content for this section."
  },
  {
    title: "Quotations from the great works of literature",
    content: "Content for this section."
  },
  {
    title: "Read quotes and sayings from famous people in history",
    content: "Content for this section."
  },
  {
    title: "Collected quotes from Albert Einstein",
    content: "Content for this section."
  }
];

export default function FAQ() {
  return (
    <div className="bg-[#1a1a1a] p-10 min-h-screen text-white px-20">
      <h1 className="text-4xl font-bold mb-8 border-b pb-5 pt-10">FAQ</h1>
      <div className="flex flex-col gap-0">
        {faqData.map((item, index) => (
          <Accordion
            key={index}
            sx={{
              backgroundColor: 'transparent',
              color: 'white',
              boxShadow: 'none',
              borderBottom: '1px solid #4a4a4a',
              borderRadius: '0 !important',
              '&:before': { display: 'none' }
            }}
          >
            <AccordionSummary
              expandIcon={index === 0 ? <ExpandMoreIcon sx={{ color: 'white' }} /> : <ChevronRightIcon sx={{ color: 'white' }} />}
              sx={{ padding: '10px 0px', paddingBottom:"10px" }}
            >
              <Typography>{item.title}</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ padding: '8px 16px', fontSize: '0.875rem', color: '#ccc' }}>
              <Typography>{item.content}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>
    </div>
  );
}