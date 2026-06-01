import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Contact = () => {
    const user=useSelector((state)=>state.userReducer.users)

  return (
    <div className='px-[5%] py-[3%] '>
        <div className="top mb-10">
            <div className="top flex justify-between">
                <div className="inner_left ">
                    <p className='flex gap-3'><span className='opacity-30'>Home /</span>  Contact</p>
                </div>
                <div className="inner_right">
                    <p>Welcome! <span className={`text-[#DB4444]`}>{user?.name}</span></p>
                </div>
            </div>
        </div>
        <div className="bottom flex flex-col gap-5 md:flex-row"> 
            <div className="left flex flex-col gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.15)] p-4 rounded md:w-[20%]">
                {/* elem */}
                <div className="elem flex flex-col gap-2">
                    <div className="line_one flex items-center gap-3">
                        <div className="color bg-[#DB4444] rounded-full p-2">
                            <img src="/images/call.png" alt="" />
                        </div>
                        <p className='font-bold text-xl'>Call to us</p>
                    </div>
                    <p>We are available 24/7, 7 days a week.</p>
                    <p>Phone: +92 3474971036</p>
                </div>
                {/* line */}
                <div className="line h-[1px] bg-black opacity-30"></div>
                {/* elem */}
                <div className="elem flex flex-col gap-2">
                    <div className="line_one flex items-center gap-3">
                        <div className="color bg-[#DB4444] rounded-full p-2">
                            <img src="/images/call.png" alt="" />
                        </div>
                        <p className='font-bold text-xl'>Write To US</p>
                    </div>
                    <p>Fill out our form and we will contact you within 24 hours.</p>
                    <p>Emails: amir.raza537918@gmail.com</p>
                    <p>Emails: amir.raza537913@gmail.com</p>
                </div>
            </div>
            <div className="right shadow-[0_10px_30px_rgba(0,0,0,0.15)] p-4 rounded md:w-[80%]">
                <form action="https://formspree.io/f/xzdwolog" method="POST" className='flex flex-col gap-3 mt-5'>

                    <div className="INPUT grid grid-cols-1 gap-3 md:flex">
                        <input className='bg-[#F5F5F5] rounded p-2 md:h-13 md:w-1/3' type="text" name="name" placeholder="Your Name" />
                        <input className='bg-[#F5F5F5] rounded p-2 md:h-13 md:w-1/3' type="email" name="email" placeholder="Your Email" />
                        <input className='bg-[#F5F5F5] rounded p-2 md:h-13 md:w-1/3' type="text" name="text" placeholder="Your Phone" />
                    </div>
                    <textarea className='bg-[#F5F5F5] rounded h-20 p-2 md:h-50 resize-none' name="message" placeholder="Your Message"></textarea>
                    <button className='bg-[#DB4444] text-[#FAFAFA] w-fit py-2 px-5 rounded md:self-end md:py-3 md:px-7' type="submit">Send</button>
                </form>
            </div>
        </div>


    </div>
  )
}

export default Contact
