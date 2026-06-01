import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { asyncLogoutUsers} from '../store/actions/userActions'
import { toast } from 'react-toastify';

const Logout = () => {
    const dispatch=useDispatch()
    
    useEffect(()=>{
        dispatch(asyncLogoutUsers())
        // toast.error("user logged out ")

    },[])
  return (
    <div>
      Logout
    </div>
  )
}

export default Logout