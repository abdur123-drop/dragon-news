import React, { use, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../AuthContext/AuthContext';
import { AnimatePresence, motion } from "motion/react"
import { Bounce, toast, ToastContainer } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const LogIn = () => {
  const {logInUser, setAuthtoast, authToast} = use(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()
  const [message, setMessage] = useState(null)
  const [animateKey, setAnimateKey] = useState(0)
  const [showHide, setShowHide] = useState(true)
  
  
  
  const handleLogIn = (e)=>{
    e.preventDefault()
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    setAnimateKey(animateKey + 1)
    logInUser(email, password)
    .then((result)=>{
      
      if(result.user.emailVerified){
        navigate(location.state ? location.state : '/')
        setAuthtoast(true)
      }
      else{
        toast.error('Please Verify Your Email', {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: false,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
      }
    })
    .catch((error)=>{
     const messageDis = error.code
    //  const mess = messageDis.slice(10, messageDis.length - 1)
      setMessage(messageDis)
     
    })
  }
  useEffect(()=>{

    if(authToast){
    toast.info('We Sent You a Verification Email in Your Email Account', {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: false,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
  }
  }, [authToast])
  return (
    <div className='px-2 md:px-20 lg:px-80  h-screen mt-20'>
            
       <div className='bg-[#111114] md:p-10 p-4 rounded-2xl'>
          <h1 className="text-3xl font-bold text-center">LogIn Now!</h1>
        <hr className="text-gray-500 my-4"/>
        <form onSubmit={handleLogIn}>
          <label>Email</label><br />
          <input type="email" name="email" placeholder="Email" className="input w-200 bg-black my-2 border-1 border-gray-600 w-full" required/><br />
          <label>Password</label><br />
          <div className='relative'>
                  <input type={showHide? 'password' : 'text'} name="password" placeholder="Password" className="input bg-black my-2 border-1 border-gray-600 w-full" required/>
                <div onClick={()=>setShowHide(!showHide)} className='absolute right-5 top-4 cursor-pointer'>{showHide ? <FaEye size={22}/> : <FaEyeSlash size={22} />}</div>
                </div>
          <br />
          <Link to={'/ForgetPassword'}><p className='font-light text-sm text-orange-500 hover:link'>Forget Password?</p></Link>
          <input type="submit" value="Log In" className="btn w-full mt-3" />
        </form>
        <p className="mt-2 font-light text-sm flex gap-2">Don't Have an Account? <Link to={'/register'} className="text-orange-500 cursor-pointer">Register !</Link></p>
        <AnimatePresence>
          {message ? <motion.p
   key={animateKey}
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 10 }}
      
      transition={{ duration: 0.4 }}
      className="text-red-600 text-center mt-6 uppercase"
>
 ( {message} )
</motion.p> : ''}
        </AnimatePresence>
        
        </div>  

        <p className='font-light my-4 pl-2 text-[14px]'>Aren't you interested in logging in ? Go to the  <Link to={'/'}><span className='text-orange-500'>Home page !</span></Link></p>
        <ToastContainer></ToastContainer>
      </div>
  );
};

export default LogIn;