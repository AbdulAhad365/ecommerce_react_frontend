import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const UserProtectedRoute = ({children}) => {
    const user=useSelector((state)=>state.userReducer.users)
    console.log(user)
    console.log(user)
    if (!user || user.length===0){
        toast.error("login first")
        return <Navigate to='/'/>
    }
  return children
}

export default UserProtectedRoute
