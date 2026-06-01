import React, { useEffect } from 'react'
import Mainroutes from './routes/Mainroutes'
import axios from './api/Axiosconfig'
// import asyncgetproducts from './reducer/userSlice'
import { useDispatch,useSelector } from "react-redux";
// import { asyncgetusers } from './store/actions/userActions'
import  {asyncCurrentUser} from './store/actions/userActions'
import  {asyncgetproducts} from './store/actions/productActions'
import  {asyncGetAllProducts} from './store/actions/cardActions'
import Nav from './components/Nav';
// import {  } from "";

const App = () => {
  const user=useSelector((state)=>state.userReducer.users)
  const product=useSelector((state)=>state.productReducer.products)
  // console.log(data)
  const dispatch=useDispatch()
  // console.log(data)

  useEffect(()=>{
      dispatch(asyncCurrentUser())
      dispatch(asyncgetproducts())
      dispatch(asyncGetAllProducts())

    },[])
  // useEffect(()=>{
  //     product.length==0 &&dispatch(asyncgetproducts())

  //   },[product])
  return (
    <div className='w-full min-h-screen bg-[#FFFFFF] text-black'>
      <Nav/>
      <Mainroutes/>
    </div>
  )
}

export default App
