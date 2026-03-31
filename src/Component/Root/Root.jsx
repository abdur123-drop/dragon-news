import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import BreakingNews from '../SliderTop/BreakingNews';
import Navbarr from '../Navbar/Navbarr';
import Footer from '../Footer/Footer';
import SmallNavbar from '../Navbar/SmallNavbar';
import SiteBar from '../SiteBar/SiteBar';

const Root = () => {
    return (
        <div className=''>
            <BreakingNews></BreakingNews>
            <Navbarr></Navbarr>
            <SmallNavbar></SmallNavbar>
            <ScrollRestoration></ScrollRestoration>
            <div className='grid md:grid-cols-4 md:max-w-10/12 max-w-19/20 mx-auto my-12 gap-8'>
                <div className='md:col-span-3'> <Outlet></Outlet></div>
                <div className='md:col-span-1'><SiteBar></SiteBar></div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;