import React, { useEffect } from 'react'
import { useNavigate, useParams } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { nanoid } from '@reduxjs/toolkit';
import { useForm } from 'react-hook-form';
import { asyncUpdateProduct } from "../../store/actions/productActions";
import { toast } from 'react-toastify';
const UpdateProduct = () => {
  const prodID = useParams();
  const allProd = useSelector((state) => state.productReducer.products);
  const user = useSelector((state) => state.userReducer.users);
  const findProd = allProd.find((prod) => prod.id === prodID.id);
  
  console.log("finded product",findProd);
  const dispatch=useDispatch()
  const navigate=useNavigate()
  const {reset,register,handleSubmit}=useForm({
    defaultValues:{
      title:findProd?.title,
      price:findProd?.price,
      description:findProd?.description,
      category:findProd?.category,
      image:findProd?.image,
      rating:findProd?.rating

      // title:findProd?.
    }
  })
  const submitted = (product) => {
    // console.log(product)
    product.id = nanoid();
    reset();
    // console.log(product)
    dispatch(asyncUpdateProduct(product,prodID.id));
    toast.success("product updated")
    // navigate("/products")
  };

 
  useEffect(()=>{
    if (findProd){
        reset(findProd);

    }
  },[findProd])
  return (
    <div className="w-full  flex flex-col mt-2 items-center md:items-start md:flex-row md: ">
      <form
        className="flex flex-col gap-8  m-4 ml-[3%] md:ml-[10%] md:mt-[4%] md:w-1/3"
        onSubmit={handleSubmit(submitted)}
      >
        <h1 className="text-4xl w-full">Edit {findProd.title}</h1>
        <p className="text-xl w-full">Enter change product detail below</p>
        <input
          {...register("title")}
          className="outline-0 border-b px-3 py-1"
          type="text"
          placeholder="title"
        />
        <input
          {...register("price")}
          className="outline-0 border-b  px-3 py-1"
          type="text"
          placeholder="0.00"
        />
        <input
          {...register("rating")}
          className="outline-0 border-b px-3 py-1"
          type="text"
          placeholder="rating"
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
        <button  className="px-5 py-2 rounded bg-orange-500 w-fit">Update </button>
      </form>
      <div className="left w-1/1 flex justify-center items-center">
        <img
          className="w-[20rem] h-[20rem] object-cover md:mt-[10%] max-w-md md:p-0  bg-[#ebd5d5b2] p-4"
          src={findProd?.image}
          alt=""
        />
      </div>
    </div>
  );
}

export default UpdateProduct
