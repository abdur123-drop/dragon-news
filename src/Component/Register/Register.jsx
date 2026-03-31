import React, { use, useState } from 'react';
import LogIn from '../LogIn/LogIn';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../AuthContext/AuthContext';
import { AnimatePresence, motion } from "motion/react"
import { FaEye, FaEyeSlash } from 'react-icons/fa';


const Register = () => {
  const {signInEmail, updateProfileSign, setLoading, emailVarification, setAuthtoast} = use(AuthContext)
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [animateKey, setAnimateKey] = useState(0)
  const [showHide, setShowHide] = useState(true)

  const handleRegister =(e)=>{
    e.preventDefault()
      const name = e.target.name.value;
      const photoUrl = e.target.photoURL.value;
      const email = e.target.email.value;
      const password = e.target.password.value;
      setAnimateKey(animateKey + 1)
      const hasUpperCase = /[A-Z]/;
const hasLowerCase = /[a-z]/;
const hasNumber = /[0-9]/;
    if(!hasUpperCase.test(password)){
      return setMessage('At Least One UpperCase Letter Required')
    }
    if(!hasLowerCase.test(password)){
      return setMessage('At Least One LowerCase Letter Required')
    }
    if(!hasNumber.test(password)){
      return setMessage('At Least One 1-9 Number Required')
    }
      const details = {
       displayName: name,
       photoURL: photoUrl
      }
      
      

    signInEmail(email, password)
    .then((result)=>{
      // console.log(result);
      updateProfileSign(details)
      .then((result)=>{
        // console.log(result);
        setLoading(false)
        emailVarification()
        .then(()=>{
          setAuthtoast(true)
          navigate('/login')
        })   
      })
      .catch((error)=>{
        setMessage(error.code)
      })

    })
    .catch((error)=>{
      const messDis = error.message.slice(10, error.message.length - 1)
      setLoading(false)
      setMessage(messDis)
    })
    
  }



    return (
       <div className='md:px-20 lg:px-80 px-2 h-screen mt-20'>
        
   <div className='bg-[#111114] p-4 md:p-10 rounded-2xl'>
      <h1 className="text-3xl font-bold text-center">Register Now!</h1>
    <hr className="text-gray-500 my-4"/>
    <form onSubmit={handleRegister}>
      <label>Name</label><br />
      <input type="text" name="name" placeholder="Name" className="input w-200 bg-black my-2 border-1 border-gray-600 w-full" required/><br />
      <label>PhotoURL</label><br />
      <input type="text" name="photoURL" placeholder="PhotoURL" className="input w-200 bg-black my-2 border-1 border-gray-600 w-full" required/><br />
      <label>Email</label><br />
      <input type='email' name="email" placeholder="Email" className="input w-200 bg-black my-2 border-1 border-gray-600 w-full" required/><br />
      <label>Password</label><br />
      <div className='relative'>
        <input type={showHide? 'password' : 'text'} name="password" placeholder="Password" className="input bg-black my-2 border-1 border-gray-600 w-full" required/>
      <div onClick={()=>setShowHide(!showHide)} className='absolute right-5 top-4 cursor-pointer'>{showHide ? <FaEye size={22}/> : <FaEyeSlash size={22} />}</div>
      </div>
      <br />
      <input type="submit" value="Register" className="btn w-full mt-3" />
    </form>
    <p className="mt-2 font-light text-sm flex gap-2">Already Have an Account? <Link to={'/login'}  className="text-orange-500 cursor-pointer">Log In</Link></p>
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
    <p className='font-light mt-4 pl-2 text-[14px]'>Aren't you interested in Register ? Go to the  <Link to={'/'}><span className='text-orange-500'>Home page !</span></Link></p>
  </div>
  
    );
};

export default Register;