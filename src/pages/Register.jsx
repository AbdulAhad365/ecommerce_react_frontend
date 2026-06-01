import { nanoid } from "@reduxjs/toolkit";
import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { asynccreateusers } from "../store/actions/userActions";
import { toast } from "react-toastify";
import Footer from "../components/Footer";
const Register = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const data = useSelector((state) => state);
  // console.log(data)
  // handler
  const submitted = (user) => {
    user.id = nanoid();
    user.isAdmin = false;
    user.cart=[]
    user.payment=[]
    user.checkout=[]
    dispatch(asynccreateusers(user));
    navigate("/login");
    toast.success("User created successfully");
  };
  return (
    <>
      <div className="text-[#000000] bg-[#FFFFFF] flex flex-col md:flex-row gap-4 px-4 mt-4 w-full h-full">
        <div className="left ">
          <img className="rounded w-[40rem]" src="/images/mobile.png" alt="" />
        </div>
        <div></div>
        <form
          className="flex flex-col gap-8  m-4 ml-[3%] md:ml-[10%] md:mt-[4%] md:w-1/3"
          onSubmit={handleSubmit(submitted)}
        >
          <h1 className="text-4xl w-full">Create an account</h1>
          <p className="text-xl w-full">Enter your details below</p>
          <input
            {...register("name")}
            className=" outline-0 p-2  border-black text-xl border-b "
            type="text"
            placeholder="name"
          />
          <input
            {...register("email")}
            className=" outline-0 p-2 border-black  text-xl border-b "
            type="email"
            placeholder="email"
          />
          <input
            {...register("photo")}
            className=" outline-0 p-2 border-black  text-xl border-b "
            type="url"
            placeholder="photo link"
          />
          <input
            {...register("password")}
            className=" outline-0  border-black p-2 text-xl border-b"
            type="password"
            placeholder="password"
          />
          <button className="px-5 py-2 rounded bg-orange-500 w-fit">
            Submit
          </button>
          <p className="inline">
            Have an accout?{" "}
            <Link className="text-blue-400 " to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
      <Footer/>
    </>
  );
};

export default Register;
