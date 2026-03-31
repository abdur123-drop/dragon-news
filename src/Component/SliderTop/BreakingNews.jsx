import React, { useEffect, useState } from 'react';
import { motion } from "motion/react"
import { LuDiamondPercent } from 'react-icons/lu';

const BreakingNews = () => {
    const [breaking, setBreaking] = useState([])



    useEffect(()=>{
        fetch('https://openapi.programming-hero.com/api/news/category/01')
        .then(res=> res.json())
        .then(result=> setBreaking(result.data))
        
    }, [])
    return (
        <div className='bg-[#e8340a] py-1 flex items-center justify-between overflow-hidden'>
            <div className='bg-white text-[#e8340a] text-xs px-3 py-1 inline-block z-10'>BREAKING</div>
            <motion.div
             className="flex whitespace-nowrap mx-20 text-[10px]"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          duration: 50,
          ease: "linear",
        }}><LuDiamondPercent></LuDiamondPercent>{breaking.map((data, index)=> <div key={index} className='flex items-center gap-2 mx-10'><LuDiamondPercent></LuDiamondPercent> <p>{data.title}</p></div>)}</motion.div>
        </div>
    );
};

export default BreakingNews;