import React from 'react';
import img1 from './img/426x581 (2).png';
import img2 from './img/426x581 (3).png';
import img3 from './img/426x581.png';
import Card from './CardRolePLay';

const items = [
    {id: 1, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai.", img: img1 },
    {id: 2, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai.", img: img2 },
    {id: 3, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai.", img: img3 },
    {id: 4, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img1 },
    {id: 5, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img2 },
    {id: 6, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img3 },
    {id: 7, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img1 },
    {id: 8, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img2 },
    {id: 9, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img3 },
    {id: 10, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img1 },
    {id: 11, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img2 },
    {id: 12, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img3 },
    {id: 13, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img1 },
    {id: 14, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img2 },
    {id: 15, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img3 },
    {id: 16, name:"Arabian Ranches", description: "The launch of this community enabled expats to own a luxurious property in Dubai. ", img: img1 },
];

export default function LikeACrud() {
  return (
    <div className='bg-[#1a1a1a] px-10 text-white min-h-screen py-10'>
      <h2 className='text-3xl mb-8'>Best Offers</h2>
      
      {/* Added grid layout to display cards properly */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
             // Changed { } to ( ) for implicit return
             <Card 
               key={item.id} 
               image={item.img} 
               title={item.name} 
               description={item.description}
             /> 
          ))}
      </div>
    </div>
  );
}