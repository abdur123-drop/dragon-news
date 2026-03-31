import React, { use, useState } from 'react';
import { AuthContext } from '../../Component/AuthContext/AuthContext';
import { Link } from 'react-router';
import { AnimatePresence, motion } from "motion/react"

const ForgetPassword = () => {
    const {forgetPassword} = use(AuthContext)
    const [message, setMessage] = useState('')
    const [alertMessage, setAlertMessage] = useState('')
     const [animateKey, setAnimateKey] = useState(0)
    const handleForget = (e)=>{
        e.preventDefault()
        const email = e.target.email.value;
        setAnimateKey(animateKey + 1)
        forgetPassword(email)
        .then(()=>{
            setMessage('Password Reset Email Sent on Your Email !')
        })
        .catch((error)=> setAlertMessage(error.message))
    }
    return (
        <>
       {
            message ?  <div className='flex items-center justify-center h-screen'>
            <div className='bg-[#111114] p-10 rounded-2xl'>
                <p className='text-3xl  '>{message}</p>
            <Link to={'/login'}><button className={'btn w-full mt-3 font-bold'}>After Password Reset On Email Then (CLICK !)</button></Link>
            </div>
        </div> : 
            <div className='flex justify-center items-center h-screen '>
            <form onSubmit={handleForget} className='bg-[#111114] p-10 rounded-2xl'>
                <label>Enter Your Email For Reset Password</label>
                <input type="email" name="email" placeholder="Email" className="input w-200 bg-black my-2 border-1 border-gray-600 w-full" required/><br />
                <input type="submit" value="Reset Password" className="btn w-full mt-3 font-bold" />
            </form>
            <AnimatePresence>
          {alertMessage ? <motion.p
   key={animateKey}
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 10 }}
      
      transition={{ duration: 0.4 }}
      className="text-red-600 text-center mt-6 uppercase"
>
 ( {alertMessage} )
</motion.p> : ''}
        </AnimatePresence>
        </div>
        }

        </>
    );
};

export default ForgetPassword;