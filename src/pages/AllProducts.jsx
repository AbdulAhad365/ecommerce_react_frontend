import { all } from 'axios'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {asyncGetAllProducts} from '../store/actions/cardActions'

const AllProducts = () => {
  const dispatch=useDispatch()
  const all_products=useSelector((state)=>state.productReducer.products)
  const allData=useSelector((state)=>state.cardReducer.allproducts)
  // console.log(allData)
  console.log(all_products.length)
  // pagination
 
  useEffect(()=>{
          dispatch(asyncGetAllProducts())
          
  },[])

    // console.log(all_products)
    const renderproduct=allData.map((single_prod)=>{
      return (
        
        <Link to={`/product/${single_prod.id}`} className=' p-4 bg-[#ebd5d5b2] flex flex-col gap-2' key={single_prod.id}>
          <img className='w-[250px] h-[250px] object-cover self-center' src={single_prod?.image} alt="" />
          <h1 className='text-xl self-center'>{single_prod.title.slice(0,20)}</h1>
          <h3>{`${single_prod?.description.slice(0,25)}...`}</h3>
          <div className='flex justify-between items-center'>
            <p className='px-4 py-1 rounded bg-[#c97b7b]'>{single_prod?.category}</p>
            <p><span className='font-bold'>$</span>{single_prod?.price}</p>
          </div>
          </Link>
      )
    })

    
  return (
    <div className='mb-30'>
      <div className="this_month px-[5%] flex gap-3 items-center mb-2">
        <img src="/images/red_rec.png" alt="img" />
        <h3 className="text-[#DB4444] font-bold text-xl">This month</h3>
      </div>
      <div className="flex justify-between px-4 md:px-[5%] mb-3 md:mb-5">
        <h1 className="text-3xl font-bold">Best Selling Products</h1>

      </div>
      <div className="flex flex-wrap flex-col md:flex-row gap-4 md:justify-center m-4">
        {all_products.length > 0 ? renderproduct : "loading..."}
      </div>
    </div>
  );}

export default AllProducts

