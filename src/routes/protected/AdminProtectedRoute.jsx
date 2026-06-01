import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
const AdminProtectedRoute = ({children}) => {
    const user=useSelector((state)=>state.userReducer.users)
    console.log(user)
    if (!user || !user?.isAdmin){
        return <Navigate to='/'/>
    }  
  return children
}

export default AdminProtectedRoute
