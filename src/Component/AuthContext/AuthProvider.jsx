import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged,sendEmailVerification,sendPasswordResetEmail,signInWithEmailAndPassword,signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../FitebaseAuth/Firebase__Auth';
import { RingLoader } from 'react-spinners';

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [detailsId, setDetailsId] = useState(localStorage.getItem('detailsId') || '')
    const [authToast, setAuthtoast] = useState(false)
    const googleProvider = new GoogleAuthProvider()
    const googleAuth = ()=>{
        // setLoading(true)
        return signInWithPopup(auth, googleProvider)
    }

    const signInEmail =(email, password)=>{
        // setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const logInUser = (email, password)=>{
        
        return signInWithEmailAndPassword(auth, email, password)
    }

    const updateProfileSign = (details)=>{
        setLoading(true)
        return updateProfile(auth.currentUser, details)
    }

    const signOutAuth = ()=>{
        setLoading(true)
       return signOut(auth)
        
    }

    const emailVarification = () =>{
        return sendEmailVerification(auth.currentUser)
    }

    const forgetPassword = (email)=>{
        return sendPasswordResetEmail(auth, email)
    }



    // const signInWithEmailPassword = ()=>{

    // }

    const AllInformation ={
        user,
        signInEmail,
        logInUser,
        updateProfileSign,
        googleAuth,
        signOutAuth,
        setDetailsId, 
        detailsId,
        setLoading,
        authToast,
        setAuthtoast,
        forgetPassword,
        emailVarification
    }

    useEffect(()=>{
        const userInfo = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)
            setLoading(false)
        })
        return ()=>{
            userInfo()
        }
    }, [])

if(loading){
    return <div className='flex items-center justify-center h-screen'><RingLoader color="#ff7100" speedMultiplier={2}/></div>
}
    
    return (
       <AuthContext value={AllInformation}>
        {children}
       </AuthContext>
    );
};

export default AuthProvider;