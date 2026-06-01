import { nanoid } from '@reduxjs/toolkit'
import React from 'react'
import {useForm} from 'react-hook-form'
import { Link,useNavigate } from "react-router-dom";
import {asyncgetusers} from '../store/actions/userActions'
import { useDispatch } from 'react-redux';
import Footer from '../components/Footer';
const Login = () => {
  const dispatch=useDispatch()
  const navigate=useNavigate()
  const {register,reset,handleSubmit,formState:{errors}}=useForm()
    const submitted=(user)=>{
      user.id=nanoid()
      // console.log(user)
      dispatch(asyncgetusers(user))
      navigate("/")
    }
  return (
    <>
     <div className='text-[#000000] bg-[#FFFFFF] flex flex-col md:flex-row gap-4 px-4 mt-4 w-full min-h-scree'>
          <div className="left ">
            <img className='rounded w-[40rem]' src="/images/mobile.png" alt="" />
          </div>
          <div>
            
          </div>
        <form className='flex flex-col gap-8  m-4 ml-[3%] md:ml-[10%] md:mt-[4%] md:w-1/3' onSubmit={handleSubmit(submitted)}>
          <h1 className='text-4xl w-full'>Login your account</h1>
          <p className='text-xl w-full'>Enter your details below</p>
          <input {...register("email")} className=' outline-0 p-2 border-black  text-xl border-b ' type="email" placeholder='email' />
          <input {...register("password")} className=' outline-0  border-black p-2 text-xl border-b' type="password" placeholder='password' />
          <button className='px-5 py-2 rounded bg-green-500 w-fit'>Submit</button>
          <p className='inline'>Dont Have an accout? <Link className='text-blue-400 ' to='/register'>Register</Link></p>
    
        </form>
       
          
        </div>
        <Footer/>
    </>
  )
}

export default Login
