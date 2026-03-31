// import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button } from "@heroui/react";

import moment from "moment";
import { use } from "react";
import { AuthContext } from "../AuthContext/AuthContext";
import Register from "../Register/Register";
import LogIn from "../LogIn/LogIn";
import { Link, NavLink } from "react-router";
import inital from '../../assets/avatar-960_720-e1562935069333.png'

const Navbarr = () => {
  const {user, signOutAuth, setAuthtoast} = use(AuthContext)
  // const {regLog, setRegLog} = useState(true)
    const timeDate = moment().format('dddd');
    const timeMonth = moment().format('MMMM Do');
    const timeYear = moment().format('YYYY');
 
//   const [isMenuOpen, setIsMenuOpen] = useState(false);


const handleSignOut= ()=>{
 signOutAuth()
 .then((result)=>{
            // console.log(result);
            setAuthtoast(false)
        })
        .catch((error)=>{
            // console.log(error);
        })
}
// console.log(user);



    return (
        <div className="bg-[#111114] border-b-1 border-gray-800 shadow-sm">
          <div className="navbar md:max-w-11/12 mx-auto items-center">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-black rounded-box z-1 mt-3 w-52 p-2 shadow space-y-6">
        <NavLink className={'hover:text-white hover:underline hover:decoration-orange-500 hover:underline-offset-[13px] text-gray-500 transition-all duration-500'} to={'/'}>Home</NavLink>
            <NavLink className={'hover:text-white hover:underline hover:decoration-orange-500 hover:underline-offset-[13px] text-gray-500 transition-all duration-500'} to={'/about'}>About</NavLink>
            <NavLink className={'hover:text-white hover:underline hover:decoration-orange-500 hover:underline-offset-[13px] text-gray-500 transition-all duration-500'} to={'contact'}>Contact</NavLink>
      </ul>
    </div>
    <a href="/" className="logo flex items-center gap-2">
  <div className="md:w-16 md:h-16 bg-orange-600 flex items-center justify-center text-2xl text-green-300 p-1"
     style={{
       clipPath: "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)"
     }}>
  🐉
</div>
  <div>
    <div className="logo-text text-xl md:text-3xl font-bold">
      Dragon <span className="text-orange-500">News</span>
    </div>
    <div className="text-[#405A5F] text-[10px] md:text-lg">Truth Has Teeth</div>
  </div>
</a>
  </div>
  <div className="navbar-center hidden lg:flex flex-col items-end gap-1">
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
  <div className="navbar-end flex items-center gap-2">
    {
      user? <div className="avatar w-10 border-3 border-white rounded-2xl">
  <div className="mask mask-squircle ">
    <img src={user?.photoURL ? user.photoURL : inital} />
  </div>
</div> : ''
    }
    

    {
      user? <button onClick={handleSignOut} className="btn bg-[#e8340a] border-none text-white md:px-10">Sign Out</button> : 
      <Link to={'/login'} className="btn bg-[#e8340a] border-none text-white md:px-10" >Log in</Link>
    }
  </div>
</div>



{/* register */}



        </div>
    );
};

export default Navbarr;