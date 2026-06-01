import { nanoid } from '@reduxjs/toolkit'
import React from 'react'
import {useForm} from 'react-hook-form'
import { useNavigate } from 'react-router-dom';
import {asyncCreateProduct} from '../../store/actions/productActions'
import {useDispatch} from 'react-redux'
import { Link } from "react-router-dom";
import Footer from '../../components/Footer';

const CreateProduct = () => {
    const {reset,register,handleSubmit}=useForm()
    const navigate=useNavigate()
    const dispatch=useDispatch()
    const submitted=(product)=>{
        // console.log(product)
        product.id=nanoid()
        reset()
        // console.log(product)
        dispatch(asyncCreateProduct(product))
        // navigate("/products")
    }
  return (
    <>
      <div className="text-[#000000] bg-[#FFFFFF] flex flex-col md:flex-row gap-4 px-4 mt-4 w-full h-full">
        <div className="left ">
          <img className="rounded w-[40rem]" src="/images/mobile.png" alt="" />
        </div>
        <div></div>
        <form
          className="flex flex-col gap-8  mx-4 ml-[3%] md:ml-[10%]  md:w-1/3"
          onSubmit={handleSubmit(submitted)}
        >
          <h1 className="text-4xl w-full">Add Products</h1>
          <p className="text-xl w-full">Enter product detail below</p>
          <input
            {...register("name")}
            className="outline-0 border-b px-3 py-1"
            type="text"
            placeholder="name"
          />
          <input
            {...register("price")}
            className="outline-0 border-b  px-3 py-1"
            type="text"
            placeholder="price"
          />
          <input
            {...register("rating")}
            className="outline-0 border-b  px-3 py-1"
            type="text"
            placeholder="rating"
          />
          <input
            {...register("title")}
            className="outline-0 border-b  px-3 py-1"
            type="text"
            placeholder="title"
          />
          <input
            {...register("description")}
            className="outline-0 border-b px-3 py-1"
            type="text"
            placeholder="description"
          />
          <input
            {...register("image")}
            className="outline-0 border-b  px-3 py-1"
            type="text"
            placeholder="image url"
          />
          <input
            {...register("category")}
            className="outline-0 border-b  px-3 py-1"
            type="text"
            placeholder="category"
          />
          <button className="px-5 py-2 rounded bg-green-500 w-fit">
            Submit
          </button>
        </form>
      </div>
      <Footer/>
    </>
  );
}

export default CreateProduct
