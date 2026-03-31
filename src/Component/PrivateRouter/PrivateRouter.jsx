import React, { use } from 'react';
import { AuthContext } from '../AuthContext/AuthContext';
import { Navigate, NavLink, useLocation } from 'react-router';

const PrivateRouter = ({children}) => {

    const {user} = use(AuthContext)
    const location = useLocation()

    if(!user){
        return <Navigate state={location?.pathname} to={'/login'}></Navigate>
    }

    return children
};

export default PrivateRouter;