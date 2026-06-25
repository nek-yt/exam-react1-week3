import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper,
  Typography
} from '@mui/material';
import { Check } from 'lucide-react';

const data = [
  { feature: "Real estate advertising", full: true, partial: true },
  { feature: "Search for tenants", full: true, partial: true },
  { feature: "Conclusion of a lease agreement", full: true, partial: true },
  { feature: "Getting paid", full: true, partial: true },
  { feature: "Key handover", full: true, partial: true },
  { feature: "Payment processing", full: true, partial: true },
  { feature: "Dealing with repair requests", full: true, partial: true },
  { feature: "DEWA connection (electricity/water)", full: true, partial: true },
  { feature: "Registration of the rental agreement Ejari", full: true, partial: true },
  { feature: "Separate administrator", full: true, partial: true },
  { feature: "Detailed inspection of the object", full: false, partial: true },
  { feature: "Property preparation before arrival", full: false, partial: true },
  { feature: "Reporting", full: false, partial: true },
  { feature: "Repair Request Management", full: false, partial: true },
  { feature: "Repair management", full: false, partial: true },
];

const ComparisonTable = () => {
  return (
    <div className="bg-[#1a1a1a] xl:px-10 px-2">
    <TableContainer component={Paper} className="bg-[#1a1a1a] rounded-none shadow-none ">
      <Table>
        <TableHead className="bg-[#ffcc00]">
          <TableRow>
            <TableCell className="font-bold text-black border-none">Included in the package</TableCell>
            <TableCell align="center" className="font-bold text-black border-none">Complete management</TableCell>
            <TableCell align="center" className="font-bold text-black border-none">Partial control</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, index) => (
            <TableRow key={index} className=" border-b border-[#3a3a3a] hover:bg-[#333]">
              <TableCell className="text-white border-none py-4 font-medium">{row.feature}</TableCell>
              <TableCell align="center" className="text-white border-none">
                {row.full && <Check className="text-yellow-500" />}
              </TableCell>
              <TableCell align="center" className="text-white border-none">
                {row.partial && <Check className="text-yellow-500" />}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </div>
  );
};

export default ComparisonTable;