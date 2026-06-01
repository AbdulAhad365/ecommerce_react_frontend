import React from 'react'

const Banner = () => {
  return (
    <div className='px-[5%] mb-20'>
      <div className="bg-[#000000] p-4 md:flex md:flex-row-reverse md:justify-between">
        <div className="right">
          <img
            className="drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            src="/images/speaker2.png"
            alt=""
          />
        </div>
        <div className="left text-[#FAFAFA] flex flex-col gap-9 md:m-13">
          <div className="txt">
            <p className="text-[#00FF66] md:text-xl">Categories</p>
            <h3 className="text-3xl font-bold md:text-5xl">
              Enhance Your Music Experience
            </h3>
          </div>
          <div className="facts flex gap-3">
            {/* function1 */}
            <div className="f1 rounded-full p-2 bg-[#FFFFFF] text-[#000000] w-18 h-18 ">
              <p className="font-semibold text-xl">23</p>
              <p>Hours</p>
            </div>
            {/* function2 */}
            <div className="f1 rounded-full p-2 bg-[#FFFFFF] text-[#000000] w-18 h-18 ">
              <p className="font-semibold text-xl">05</p>
              <p>Days</p>
            </div>
            {/* function3 */}
            <div className="f1 rounded-full p-2 bg-[#FFFFFF] text-[#000000] w-18 h-18 ">
              <p className="font-semibold text-xl">59</p>
              <p>Mintues</p>
            </div>
            {/* function4 */}
            <div className="f1 rounded-full p-2 bg-[#FFFFFF] text-[#000000] w-18 h-18 ">
              <p className="font-semibold text-xl">35</p>
              <p>Seconds</p>
            </div>
          </div>
          <button className="w-fit px-6 py-2 bg-[#00FF66] rounded text-mdx">Buy Now!</button>
        </div>
      </div>
    </div>
  );
}

export default Banner
