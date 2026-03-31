import React, { use, useEffect, useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { motion } from "framer-motion";
import { AuthContext } from '../../Component/AuthContext/AuthContext';
import { Link, useLocation } from 'react-router';
const CardDetails = () => {
    const [singleDetails, setSingleDetails] = useState([])
    const {detailsId} = use(AuthContext)
    const location = useLocation()
    // console.log(location);

    useEffect(()=>{
        fetch(`https://openapi.programming-hero.com/api/news/${detailsId}`)
        .then(res=> res.json())
        .then(data=> {
            const signleData = data.data[0]
            setSingleDetails(signleData)
        })
    }, [detailsId])
    
    return (
        <div>
            <h1 className='text-white text-2xl font-bold mb-2'>Dragon News</h1>
            <div>
                <img className='border-3 border-orange-500 rounded-2xl' src={singleDetails?.image_url} alt="" />
                <h3 className='text-3xl font-bold my-4'><span className='text-orange-500'>News:</span> {singleDetails?.title}</h3>
                <hr className='text-gray-600'/>
                <p className='text-gray-600 mt-2'><span className='text-orange-500'>Details: </span> {singleDetails?.details}</p>
            </div>
           <Link to={'/'}> <motion.button
  className="btn bg-orange-500 text-white shadow-none border-none mt-6 flex items-center gap-2"
  whileHover="hover"
>
  <motion.span
    variants={{
      hover: { x: -10 }
    }}
    transition={{ type: "spring", stiffness: 200 }}
  >
    <FaArrowLeft />
  </motion.span>

  All News In This Categories
</motion.button></Link>
        </div>
    );
};

export default CardDetails;