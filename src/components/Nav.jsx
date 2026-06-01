import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import "./Navbar.scss";
import { useDispatch,useSelector } from "react-redux";
import  {asyncCurrentUser} from '../store/actions/userActions'
const Nav = () => {
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const [open,setOpen]=useState(false)
  const [open2,setOpen2]=useState(false)
  const [open3,setOpen3]=useState(false)
  let user=useSelector((state)=>state.userReducer.users)
//    console.log(user.length)
//    dispatch(asyncCurrentUser())
    const defaultImg ="https://img.magnific.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
    
    return (
      <header className="">
        <div className="left">
          <h1 className="font-bold">Logo</h1>
          <div className={`nav ${open ? "show" : ""}`}>
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `hover:underline underline-offset-4 ${isActive ? "text-red-300" : ""}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `hover:underline underline-offset-4 ${isActive ? "text-red-300" : ""}`
              }
            >
              Contact
            </NavLink>
            {/* <NavLink to='/products' onClick={()=>setOpen(false)} className={({isActive})=>`hover:underline underline-offset-4 ${isActive?'text-red-300':''}`}>Products</NavLink> */}
           {!user?.email &&  <NavLink
              to="/login"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `hover:underline underline-offset-4 ${isActive ? "text-red-300" : ""}`
              }
            >
              Login
            </NavLink>}
            {/* <NavLink to='/register' onClick={()=>setOpen(false)} className={({isActive})=>`hover:underline underline-offset-4 ${isActive?'text-red-300':''}`}>Register</NavLink> */}
            {user?.isAdmin && (
              <NavLink
                to="/admin/create-product"
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `hover:underline underline-offset-4 ${isActive ? "text-red-300" : ""}`
                }
              >
                Create product
              </NavLink>
            )}
            {user?.email && (
              <NavLink
                to="/about"
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `hover:underline underline-offset-4 ${isActive ? "text-red-300" : ""}`
                }
              >
                About
              </NavLink>
            )}
          </div>
          <div className="flex w-fit">
            <form className="bg-[#530b0b57] opacity-20 relative flex items-center gap-2 rounded">
              <input
                className="px-6 outline-0"
                type="wow"
                placeholder="What are you looking for?"
                name=""
                id=""
              />
              <img
                className="absolute right-0 text-background-black mr-1"
                src="/images/search.png"
                alt=""
              />
            </form>
            <div className="hidden md:flex md:gap-4 ml-4">
              <a href="#">
                <img src="/images/Cart1.png" alt="" />
              </a>
              <a onClick={() => setOpen2(!open2)} >
                <img
                  className="w-[35px] h-[35px] object-cover rounded-full"
                  src={user?.photo || defaultImg}
                  alt=""
                />
              </a>
              {/* /user/manage_account */}
              {user?.email && (
                <div className={`clickable ${open2 ? "show" : ""}`}>
                  <div className="menu text-[#FAFAFA] bg-[rgba(0,0,0,0.5)] p-4 rounded flex flex-col gap-3">
                    {/* buttton */}
                    
                    <NavLink
                          to="/user/manage_account"
                          onClick={() => setOpen2(false)}
                          className="flex items-center gap-4"
                        >
                        <img src="/images/user.png" alt="" />
                        <p>Manage my Account</p>

                        </NavLink>
                       
                    {/* buttton */}
                     <NavLink
                          to="/user/manage_account"
                          onClick={() => setOpen2(false)}
                          className="flex items-center gap-4"
                        >
                        <img src="/images/icon-cancel.png" alt="" />
                        <p>My order</p>

                        </NavLink>
                    {/* buttton */}
                     <NavLink
                          to="/user/manage_account"
                          onClick={() => setOpen2(false)}
                          className="flex items-center gap-4"
                        >
                        <img src="/images/Icon-Reviews.png" alt="" />
                        <p>My Reviews</p>

                        </NavLink>
                    {/* buttton */}
                     <NavLink
                          to="/logout"
                          onClick={() => setOpen2(false)}
                          className="flex items-center gap-4"
                        >
                        <img src="/images/logout.png" alt="" />
                        <p>Logout</p>

                        </NavLink>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="right flex gap-3 relative'">
          {open3?
          <div className={`menu text-[#FAFAFA] bg-[rgba(0,0,0,0.5)] p-4 rounded flex-col gap-3 absolute top-12 right-5 ${!open3?"hidden":"flex"}`}>
                    {/* buttton */}
                    
                    <NavLink
                          to="/user/manage_account"
                          onClick={() => setOpen3(false)}
                          className="flex items-center gap-4"
                        >
                        <img src="/images/user.png" alt="" />
                        <p>Manage my Account</p>

                        </NavLink>
                       
                    {/* buttton */}
                     <NavLink
                          to="/user/manage_account"
                          onClick={() => setOpen3(false)}
                          className="flex items-center gap-4"
                        >
                        <img src="/images/icon-cancel.png" alt="" />
                        <p>My order</p>

                        </NavLink>
                    {/* buttton */}
                     <NavLink
                          to="/user/manage_account"
                          onClick={() => setOpen3(false)}
                          className="flex items-center gap-4"
                        >
                        <img src="/images/Icon-Reviews.png" alt="" />
                        <p>My Reviews</p>

                        </NavLink>
                    {/* buttton */}
                     <NavLink
                          to="/logout"
                          onClick={() => setOpen3(false)}
                          className="flex items-center gap-4"
                        >
                        <img src="/images/logout.png" alt="" />
                        <p>Logout</p>

                        </NavLink>
                  </div>:""}
          
          <a onClick={() => setOpen3(!open3)} >
                <img
                  className="w-[25px] h-[25px] object-cover rounded-full"
                  src={user?.photo || defaultImg}
                  alt=""
                />
              </a>
          <a onClick={() => setOpen(!open)} id="btn" href="#">
            ☰
          </a>

        </div>
      </header>
    );
}

export default Nav
