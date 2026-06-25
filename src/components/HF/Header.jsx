import React, { useState } from 'react';
import { ChevronDown, Menu as MenuIcon, X } from 'lucide-react';
import { Button, Menu as MuiMenu, MenuItem, Drawer, IconButton, Modal, Box as MuiBox, TextField } from '@mui/material';
import { NavLink, Link } from 'react-router';
import logo from './img/Logo (3).png';

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // Added modal state
  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const navLinkClass = ({ isActive }) => 
    `hover:text-orange-500 transition ${isActive ? 'text-orange-500 font-bold' : 'text-white'}`;

  return (
    <nav className="bg-[#1a1a1a]/40 backdrop-blur-2xl text-white py-4 px-8 flex items-center justify-between fixed w-full top-0 z-50">
      <Link to='/'><img src={logo} alt="Logo" /></Link> 
      <div className="hidden md:flex items-center gap-8">
        <div>
          <Button onClick={handleClick} sx={{ color: 'white', textTransform: 'none', fontWeight: 'bold' }}>
            BUY <ChevronDown size={16} />
          </Button>
          <MuiMenu anchorEl={anchorEl} open={open} onClose={handleClose}>
            <Link to='/ser'><MenuItem onClick={handleClose}>Service</MenuItem></Link>
            <Link to='/car'><MenuItem onClick={handleClose}>Categories</MenuItem></Link>
            <Link to='/con'><MenuItem onClick={handleClose}>Contact</MenuItem></Link>
          </MuiMenu>
        </div>
        <NavLink to="/blog" className={navLinkClass}>BLOG</NavLink>
        <NavLink to="/car" className={navLinkClass}>CATEGORIES</NavLink>
        <NavLink to="/con" className={navLinkClass}>CONTACT</NavLink>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <button onClick={() => setIsModalOpen(true)} className="bg-[#ffd700] text-black px-4 py-2 font-bold hover:bg-yellow-400 transition">Book a consultation</button>
        <div className="flex gap-2 text-sm">
          <span className="text-yellow-500 font-bold">EN</span>
          <span className="text-gray-500">RU</span>
        </div>
        <div className="text-sm font-mono">+7 (212) 674-25-10</div>
      </div>

      <div className="md:hidden">
        <IconButton onClick={() => setIsDrawerOpen(true)} sx={{ color: 'white' }}>
          <MenuIcon />
        </IconButton>
      </div>

      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <MuiBox className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-10 w-[400px] outline-none shadow-2xl">
          <IconButton className="absolute top-2 right-2" onClick={() => setIsModalOpen(false)}><X /></IconButton>
          <h2 className="text-2xl font-bold text-center mb-2">Leave your contacts</h2>
          <p className="text-center text-sm mb-6">we will contact you within three hours</p>
          <TextField fullWidth label="Name" variant="standard" margin="normal" />
          <TextField fullWidth label="Phone" variant="standard" margin="normal" className="mb-8" />
          <Button fullWidth variant="contained" className="bg-[#ffd700] text-black font-bold py-3 shadow-none hover:bg-yellow-400">Send</Button>
        </MuiBox>
      </Modal>

      <Drawer anchor="right" open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} PaperProps={{ sx: { backgroundColor: '#1a1a1a', color: 'white', width: '100%' } }}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-10">
            <img src={logo} alt="Logo" />
            <IconButton onClick={() => setIsDrawerOpen(false)} sx={{ color: 'white' }}><X /></IconButton>
          </div>
          
          <div className="flex flex-col gap-6 text-2xl font-bold">
            <div>
              <Button onClick={handleClick} sx={{ color: 'black', textTransform: 'none', fontWeight: 'bold', fontSize: '1.5rem' }}>
                BUY <ChevronDown size={24} />
              </Button>
              <MuiMenu anchorEl={anchorEl} open={open} onClose={handleClose}>
                <Link to='/ser'><MenuItem onClick={handleClose}>Service</MenuItem></Link>
                <Link to='/car'><MenuItem onClick={handleClose}>Categories</MenuItem></Link>
                <Link to='/con'><MenuItem onClick={handleClose}>Contact</MenuItem></Link>
              </MuiMenu>
            </div>
            <Link to="/blog" onClick={() => setIsDrawerOpen(false)}>BLOG</Link>
            <Link to="/con" onClick={() => setIsDrawerOpen(false)}>ABOUT</Link>
            <Link to="/con" onClick={() => setIsDrawerOpen(false)}>CONTACT</Link>
          </div>

          <div className="mt-auto flex flex-col gap-6">
            <button onClick={() => {setIsModalOpen(true); setIsDrawerOpen(false);}} className="bg-[#ffd700] text-black py-4 font-bold">Book a consultation</button>
            <div className="text-sm font-mono">+7 (212) 674-25-10</div>
          </div>
        </div>
      </Drawer>
    </nav>
  );
};

export default Navbar;