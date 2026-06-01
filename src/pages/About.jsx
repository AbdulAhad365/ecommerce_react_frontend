import React from 'react'
import Footer from "../components/Footer";
const About = () => {
  return (
    <>
      <div className="mt-10 px-[5%]">
        <div className="story flex flex-col-reverse gap-4 md:flex-row">
          <div className="left flex flex-col gap-4 px-[4%] md:w-1/2 md:mt-20">
            <h1 className="text-3xl font-bold md:text-5xl ">Our Story</h1>
            <div className="p">
              <p className="">
                Launced in 2015, Exclusive is South Asia’s premier online
                shopping makterplace with an active presense in Bangladesh.
                Supported by wide range of tailored marketing, data and service
                solutions, Exclusive has 10,500 sallers and 300 brands and
                serves 3 millioons customers across the region.
              </p>
              <p>
                Exclusive has more than 1 Million products to offer, growing at
                a very fast. Exclusive offers a diverse assotment in categories
                ranging from consumer.
              </p>
            </div>
          </div>
          <div className="right">
            <img src="/images/girls.png" alt="" />
          </div>
        </div>

        {/* specialities */}
        <div className="specilities grid grid-cols-2 justify-center items-center gap-4 mt-20 mb-10 md:flex md:justify-center md:gap-8 md:mt-40">
          {/* spec */}
          <div className="spec p-7 border border-[##0000004D] rounded w-fit flex flex-col gap-3 items-center justify-center">
            <div className="gray bg-[#2f2e3063] rounded-full p-2 w-fit">
              <img
                className="bg-[#000000] rounded-full p-2"
                src="/images/icon_shop.png"
                alt=""
              />
            </div>
            <div className="txt flex flex-col items-center">
              <h3 className="text-2xl font-bold">10.5k</h3>
              <p>Sallers active our site</p>
            </div>
          </div>
          {/* spec */}
          <div className="spec p-7 border border-[##0000004D] rounded w-fit flex flex-col gap-3 items-center justify-center bg-[#DB4444] text-[#FFFFFF]">
            <div className="gray bg-[#ffffff46] rounded-full p-2 w-fit">
              <img
                className="bg-[#FFFFFF] rounded-full p-2"
                src="/images/Icon-Sale.png"
                alt=""
              />
            </div>
            <div className="txt flex flex-col items-center">
              <h3 className="text-2xl font-bold">33k</h3>
              <p>Monthly Produduct Sale</p>
            </div>
          </div>
          {/* spec */}
          <div className="spec p-7 border border-[##0000004D] rounded w-fit flex flex-col gap-3 items-center justify-center">
            <div className="gray bg-[#2f2e3063] rounded-full p-2 w-fit">
              <img
                className="bg-[#000000] rounded-full p-2"
                src="/images/Icon-Shopping bag .png"
                alt=""
              />
            </div>
            <div className="txt flex flex-col items-center">
              <h3 className="text-2xl font-bold">45.5k</h3>
              <p>Sallers active our site</p>
            </div>
          </div>
          {/* spec */}
          <div className="spec p-7 border border-[##0000004D] rounded w-fit flex flex-col gap-3 items-center justify-center">
            <div className="gray bg-[#2f2e3063] rounded-full p-2 w-fit">
              <img
                className="bg-[#000000] rounded-full p-2"
                src="/images/Icon-Moneybag.png"
                alt=""
              />
            </div>
            <div className="txt flex flex-col items-center">
              <h3 className="text-2xl font-bold">25k</h3>
              <p>gross sale our site</p>
            </div>
          </div>
        </div>

        {/* persons */}
        <div className="persons flex flex-col gap-3 md:flex-row md:justify-center md:gap-6 mt-40 mb-40">
          {/* person */}
          <div className="person flex flex-col ">
            <div className="img ">
              <div className="gray rounded bg-[#a5949471] w-fit px-6 pt-6 ">
                <img src="/images/p1.png" alt="" />
              </div>
            </div>
            <div className="txt flex flex-col  mt-5 ">
              <h3 className="text-2xl font-bold">Tom Cruise</h3>
              <p>Founder & Chairman</p>
              <div className="logos flex gap-4 mt-2">
                <img src="/images/twitter_black.png" alt="" />
                <img src="/images/insta_black.png" alt="" />
                <img src="/images/Icon-Linkedin.png" alt="" />
              </div>
            </div>
          </div>
          {/* person */}
          <div className="person flex flex-col ">
            <div className="img ">
              <div className="gray rounded bg-[#a5949471] w-fit px-6 pt-6 ">
                <img src="/images/p2.png" alt="" />
              </div>
            </div>
            <div className="txt flex flex-col  mt-5 ">
              <h3 className="text-2xl font-bold">Emma Watson</h3>
              <p>Managing Director</p>
              <div className="logos flex gap-4 mt-2">
                <img src="/images/twitter_black.png" alt="" />
                <img src="/images/insta_black.png" alt="" />
                <img src="/images/Icon-Linkedin.png" alt="" />
              </div>
            </div>
          </div>
          {/* person */}
          <div className="person flex flex-col ">
            <div className="img ">
              <div className="gray rounded bg-[#a5949471]  px-6 pt-6 ">
                <img src="/images/p4.png" alt="" />
              </div>
            </div>
            <div className="txt flex flex-col  mt-5 ">
              <h3 className="text-2xl font-bold">Will Smith</h3>
              <p>Product Designer</p>
              <div className="logos flex gap-4 mt-2">
                <img src="/images/twitter_black.png" alt="" />
                <img src="/images/insta_black.png" alt="" />
                <img src="/images/Icon-Linkedin.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        {/* services */}
        <div className="service flex flex-col md:flex-row md:justify-between gap-5 text-[#000000] mt-6 md:mt-25">
          <div className="ser1 flex flex-col gap-2 md:gap-4">
            <div className="gray bg-[#2f2e3063] w-fit rounded-full p-3 self-center">
              <img
                className="bg-[#000000] rounded-full p-4"
                src="/images/icon-delivery.png"
                alt=""
              />
            </div>
            <div className="txt">
              <h3 className="text-2xl font-bold">FREE AND FAST DELIVERY</h3>
              <p>Free delivery for all orders over $140</p>
            </div>
          </div>
          <div className="ser2 flex flex-col gap-2 md:gap-4">
            <div className="gray bg-[#2f2e3063] w-fit rounded-full p-3 self-center">
              <img
                className="bg-[#000000] rounded-full p-4"
                src="/images/Icon-Customer service.png"
                alt=""
              />
            </div>
            <div className="txt">
              <h3 className="text-2xl font-bold">24/7 CUSTOMER SERVICE</h3>
              <p>Friendly 24/7 customer support</p>
            </div>
          </div>
          <div className="ser3 flex flex-col gap-2 md:gap-4">
            <div className="gray bg-[#2f2e3063] w-fit rounded-full p-3 self-center">
              <img
                className="bg-[#000000] rounded-full p-4"
                src="/images/Icon-secure.png"
                alt=""
              />
            </div>
            <div className="txt">
              <h3 className="text-2xl font-bold">MONEY BACK GUARANTEE</h3>
              <p>We reurn money within 30 days</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About
