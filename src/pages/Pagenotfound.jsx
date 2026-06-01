import React from 'react'
import Footer from '../components/Footer';

const Pagenotfound = () => {
  return (
    <>
    <div className="flex flex-col gap-5 items-center mt-[10%] mb-[45%] md:mb-[5%]">
      <h1 className="text-5xl font-bold md:text-8xl">404 Not Found</h1>
      <p>Your visited page not found. You may go home page.</p>
      <button className="px-6 py-2 text-[#FAFAFA] bg-[#DB4444] rounded">
        Back to the home page
      </button>
    </div>
    <Footer/>
    </>
  );
}

export default Pagenotfound
