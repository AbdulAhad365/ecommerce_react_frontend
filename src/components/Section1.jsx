import React, { useEffect, useState } from 'react'

const Section1 = () => {
    const images = ["/images/iphone1.png", "/images/iphone3.png","/images/iphone4.png",];
    const [index,setIndex]=useState(0)
    useEffect(()=>{
        const id=setInterval(()=>{
            setIndex((prev)=>(prev+1)%images.length)
        },6000)

        return ()=>clearInterval(id)
    },[])
  return (
    <div className="mb-40 px-[5%] py-[2%] md:flex md:flex-row-reverse items-stretch md:gap-5">
      <div className="top bg-[#000000] text-[#FAFAFA] md:w-[85%] rounded md:flex md:flex-row-reverse items-center ">
        <div className="inner_left md:w-[60%] md:mt-10 flex justify-center ">
          <img
            className="w-[500px] h-[400px]  overflow-hidden object-cover md:w-[600px]"
            src={images[index]}
            alt=""
          />
        </div>
        <div className="inner_right px-[5%] py-[5%] flex flex-col gap-3  md:gap-7 md:w-[40%]">
          <div className="same_line flex  gap-3 items-center">
            <img
              className="w-[20px] md:w-[40px]"
              src="/images/iphone_logo.png"
              alt=""
            />
            <p className="text-2xl">iPhone 14 Series</p>
          </div>
          <h3 className="text-3xl font-bold md:text-6xl">
            Up to 10% off Voucher
          </h3>
          <button className="flex gap-2  w-fit">
            <p className="border-b">Shop now</p>
            <img src="/images/right.png" alt="" />
          </button>
          <div className="circles flex self-center justify-self-center  mt-5 gap-1 mb-5 md:mt-20 md:self-end">
            <div
              className={`c h-2 w-2 bg-[#FFFFFF] rounded-full ${index === 0 ? "bg-red-500  border-2 border-white" : ""}`}
            ></div>
            <div
              className={`c h-2 w-2 bg-[#FFFFFF] rounded-full ${index === 1 ? "bg-red-500  border-2 border-white" : ""}`}
            ></div>
            <div
              className={`c h-2 w-2 bg-[#FFFFFF] rounded-full ${index === 2 ? "bg-red-500  border-2 border-white" : ""}`}
            ></div>
          </div>
        </div>
      </div>
      <div className="bottom  md:w-[15%] md:flex gap-6">
        <div className="left grid grid-cols-2 mt-10 md:flex md:flex-col md:gap-3">
          <a className="flex items-center gap-2" href="#">
            Women Fashion{" "}
            <img
              src="/images/right_cursor.png"
              alt=""
              className="w-[12px] h-[12px]"
            />
          </a>
          <a className="flex items-center gap-2" href="#">
            Men’s Fashion{" "}
            <img
              src="/images/right_cursor.png"
              alt=""
              className="w-[12px] h-[12px]"
            />
          </a>
          <a href="#">Electronics</a>
          <a href="#">Home & Lifestyle</a>
          <a href="#">Medicine</a>
          <a href="#">Sports & Outdoor</a>
          <a href="#">Baby’s & Toys</a>
          <a href="#">Groceries & Pets</a>
          <a href="#">Health & Beauty</a>
        </div>
        <div className="w-[2px] bg-[#2f2e3063] self-stretch"></div>
      </div>
    </div>
  );
}

export default Section1
