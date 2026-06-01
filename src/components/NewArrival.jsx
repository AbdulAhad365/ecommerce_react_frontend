import React from "react";

const NewArrival = () => {
  return (
    <div className="text-[#FAFAFA] px-[5%] mb-10  ">
      <div className="feature flex gap-3">
        <img src="/images/red_rec.png" alt="" />
        <p className="text-[#DB4444] font-bold text-xl">Featured</p>
      </div>
      <h1 className="text-5xl mb-10 text-[#000000] font-bold">New Arrival</h1>
      <div className="elements flex flex-col gap-6 md:flex-row">
        <div className="top relative bg-[#000000] px-6 pt-20 pb-10 rounded">
          <img src="/images/playstation.png" className="" alt="" />
          <div className="txt absolute  bottom-5 flex flex-col gap-1 ">
            <h3 className="text-2xl">PlayStation 5</h3>
            <p className="w-[90%]">
              Black and White version of the PS5 coming out on sale.
            </p>
            <button className="w-fit underline underline-offset-3 decoration-[0.5px] decoration-white/30 text-xl">
              Shop Now
            </button>
          </div>
        </div>
        <div className="bottom flex flex-col gap-6">
          <div className="women relative bg-[#000000f5] rounded">
            <img src="/images/women.png" alt="" />
            <div className="txt absolute px-[5%] bottom-5 flex flex-col gap-1 ">
              <h3 className="text-2xl">PlayStation 5</h3>
              <p className="w-[90%]">
                Black and White version of the PS5 coming out on sale.
              </p>
              <button className="w-fit underline underline-offset-3 decoration-[0.5px] decoration-white/30 text-xl">
                Shop Now
              </button>
            </div>
          </div>
          <div className="accessories flex flex-col md:flex-row gap-4 ">
            <div className="speaker relative bg-[#000000] rounded">
              <img
                className=""
                src="/images/speaker.png"
                className="py-10 px-20 rounded"
                alt=""
              />
              <div className="txt absolute px-[5%] bottom-5 flex flex-col gap-1 ">
                <h3 className="text-2xl">PlayStation 5</h3>
                <p className="w-[90%]">
                  Black and White version of the PS5 coming out on sale.
                </p>
                <button className="w-fit underline underline-offset-3 decoration-[0.5px] decoration-white/30 text-xl">
                  Shop Now
                </button>
              </div>
            </div>
            <div className="speaker relative bg-[#000000] rounded">
              <img
                className=""
                src="/images/perfume.png"
                className="py-10 px-20 rounded"
                alt=""
              />
              <div className="txt absolute px-[5%] bottom-5 flex flex-col gap-1 ">
                <h3 className="text-2xl">Perfume</h3>
                <p className="w-[90%]">GUCCI INTENSE OUD EDP</p>
                <button className="w-fit underline underline-offset-3 decoration-[0.5px] decoration-white/30 text-xl">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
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
  );
};

export default NewArrival;
