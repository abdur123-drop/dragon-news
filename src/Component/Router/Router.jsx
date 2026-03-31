import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../../Pages/Home/Home";
import About from "../../Pages/About/About";
import Contact from "../../Pages/Contact/Contact";
import Register from "../Register/Register";
import LogIn from "../LogIn/LogIn";
import CardDetails from "../../Pages/CardDetails/CardDetails";
import PrivateRouter from "../PrivateRouter/PrivateRouter";
import ForgetPassword from "../../Pages/ForgetPassword/ForgetPassword";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: 'about',
                Component: About
            },
            {
                path: 'contact',
                Component: Contact
            },{
                path: '/newDetails/:userId',
                element: <PrivateRouter><CardDetails></CardDetails></PrivateRouter>
            }

        ]
    },
    {
                path: '/register',
                Component: Register

            },
            {
                path: '/login',
                Component: LogIn
            },{
                path:'/ForgetPassword',
                Component: ForgetPassword
            }
])