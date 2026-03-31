import React, { use, useEffect, useState } from 'react';
import { Link } from 'react-router';
import './Home.css'
import SignleHomeData from './SignleHomeData';
import NOContent from '../../assets/ad-pop-up_4842860.png'
import { AnimatePresence, motion } from "motion/react"
import { RingLoader } from 'react-spinners';
import { AuthContext } from '../../Component/AuthContext/AuthContext';
import { toast, ToastContainer, Zoom } from 'react-toastify';


const catagoriesData = fetch('https://openapi.programming-hero.com/api/news/categories').then(res=> res.json())

const Home = () => {
    const [categoId, setCategoId] = useState('01')
    const [homeData, setHomeData] = useState([])
    const [loading, setLoading] = useState(true)
    const cataData = use(catagoriesData)
    const {setDetailsId,  authToast, setAuthtoast} = use(AuthContext)
    const realData = cataData.data.news_category;

    useEffect(() => {
  if (authToast) {
    toast.success('Successfully Log In', {
      position: "top-right",
      autoClose: 3000,
      transition: Zoom,
    });
    setAuthtoast(false)
  }
}, [authToast, setAuthtoast]);
    useEffect(()=>{
        fetch(`https://openapi.programming-hero.com/api/news/category/${categoId}`)
        .then(res=> res.json())
        .then(data=> {setHomeData(data.data)
            setLoading(false)
        })
    }, [categoId])
    return (
        <div className='grid grid-cols-3 md:gap-6 gap-2'>
            <motion.div initial={{x: -150}} animate={{x: 0}} transition={{ duration: 0.5 }} className='col-span-1 mt-4 '>
                <div className='sticky top-6'>
                    <h2 className='font-semibold mb-4'>All Catagories</h2>
                <div className=' rounded-lg '>
                    {
                        realData.map(data=> <button key={data.category_id} onClick={()=> setCategoId(data.category_id)} className={`${categoId === data.category_id ? 'text-white bg-orange-500 transition-all duration-500' : 'text-[#405A5F]'} w-full bg-black text-start p-2 mb-[1px] cursor-pointer hover:text-white text-[12px] md:text-[14px] lg:text-lg`}>{data.category_name}</button>
                        )
                    }
                </div>
                </div>
            </motion.div>
            <div className='col-span-2 '>
                {
                    homeData.length > 0 ? homeData.map(data=> <AnimatePresence key={data._id} mode='wait'><motion.div onClick={()=> {
                        setDetailsId(`${data._id}`)
                        localStorage.setItem('detailsId', data._id)
                    }} key={data._id} initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -40 }}
    transition={{ duration: 0.3 }}><Link to={`/newDetails/${data._id}`}><SignleHomeData data={data} ></SignleHomeData></Link></motion.div></AnimatePresence>) : loading ? <div className='flex items-center justify-center mt-10'><RingLoader color="#ff7100" speedMultiplier={2}/></div> : <div className='flex flex-col items-center justify-center'> <motion.img
    src={NOContent}
    alt=""
    className="w-20 "
    animate={{
  x: [0, 230, 230, 0, -230, -230, 0],
  y: [0, 0, 120, 120, 120, 0, 0],
}}

transition={{
  duration: 6,
  ease: "easeInOut",
  times: [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1],
  repeat: Infinity,
  scale: [1, 1.1, 1]
}}
  
/> <motion.p
    className="text-2xl font-bold text-center"
    animate={{
      scale: [1, 1.1, 1],
      opacity: [0.7, 1, 0.7],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    Sorry! No Content Added Yet
  </motion.p></div>
                }
            </div>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default Home;