import React from 'react';
import { NavLink } from 'react-router';
import './SmallNavbar.css'
import moment from 'moment';

const SmallNavbar = () => {
     const timeDate = moment().format('dddd');
        const timeMonth = moment().format('MMMM Do');
        const timeYear = moment().format('YYYY');
    return (
        <>
        <div className='hidden md:block '>
            <div className='bg-[#111114] flex justify-center gap-8 py-2 border-b-1 border-gray-800 shadow-sm '>
                <NavLink className={'hover:text-white hover:underline hover:decoration-orange-500 hover:underline-offset-[13px] text-gray-500 transition-all duration-500'} to={'/'}>Home</NavLink>
            <NavLink className={'hover:text-white hover:underline hover:decoration-orange-500 hover:underline-offset-[13px] text-gray-500 transition-all duration-500'} to={'/about'}>About</NavLink>
            <NavLink className={'hover:text-white hover:underline hover:decoration-orange-500 hover:underline-offset-[13px] text-gray-500 transition-all duration-500'} to={'contact'}>Contact</NavLink>
            </div>

        </div>
        <div>
        <div className="bg-[#111114] flex flex-col justify-center items-center py-1 border-b-1 border-gray-800 shadow-sm block md:hidden">
    <p className="font-bold text-[#dcb444] text-sm">
      <span>{timeDate}</span>,  
    <span> {timeMonth}</span>, 
    <span> {timeYear}</span>
    </p>
    <div className="flex items-center gap-3 text-xs">
      <div className="inline-grid *:[grid-area:1/1]">
  <div className="status bg-red-600 animate-ping "></div>
  <div className="status bg-red-600"></div>
</div> <p className="text-[#405A5F]">Live Coverage Active</p>
    </div>
  </div>
        </div>
        </>
    );
};

export default SmallNavbar;