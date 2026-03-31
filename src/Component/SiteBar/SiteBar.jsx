import React, { use } from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import Qzone from './Qzone';
import { AuthContext } from '../AuthContext/AuthContext';
import { Link } from 'react-router';
import { motion } from "motion/react"


const qzone = fetch('https://openapi.programming-hero.com/api/news/category/01').then(res=> res.json())

const SiteBar = () => {
    
    const qzoneData = use(qzone)
    const mapQzone = qzoneData.data
    const {googleAuth, user, setAuthtoast} = use(AuthContext)
    


    const handleGoogleClick =()=>{
        googleAuth()
        .then((result)=>{
            // console.log(result);
            setAuthtoast(true)
        })
        .catch((error)=>{
            // console.log(error);
        })
    }

    



    return (
        <motion.div initial={{x: 180}} animate={{x: 0}} transition={{ duration: 0.4 }} className='md:sticky md:top-6'>
{/* Auth Button */}
{
    user? '': <div >
    <h2 className='font-semibold mb-4'>Log In With</h2>
        {/* Google */}
<button onClick={handleGoogleClick} className="btn bg-[#111114] text-white border-1 border-orange-500 shadow-none mb-3 w-full hover:bg-white hover:text-orange-500 hover:border-none">
  <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
  Login with Google
</button>

</div>
}

{/* Find Us */}
<h2 className='mt-8 font-semibold mb-4'>Find Us On</h2>
<div className=' rounded-lg bg-[#111114] space-y-2 mb-4'>
        <Link target='_blank' to={'https://www.facebook.com/Stella.Yeo.82'}><button className='hover:link flex items-center gap-2 border-b-1 w-full py-3 px-4 border-black'><FaFacebook />Facebook</button></Link>
        <Link target='_blank' to={'https://x.com/abdur_rahi1032'}><button className='hover:link flex items-center gap-2 border-b-1 w-full py-3 px-4 border-black'><FaTwitter />Twitter</button></Link>
        <Link target='_blank' to={'https://www.instagram.com/orvolifestyle/'}><button className='hover:link flex items-center gap-2 py-3 px-4 border-black'><FaInstagram />Instagram</button></Link>
</div>
{/* Q Zone */}
<div className='bg-[#111114] px-4 py-2 mt-6 rounded-lg'>
    <h2 className=' font-semibold mb-4'>Q - Zone</h2>
    {
        mapQzone.map(data=> <Qzone key={data._id} data={data}></Qzone>)
    }
</div>

        </motion.div>
    );
};

export default SiteBar;