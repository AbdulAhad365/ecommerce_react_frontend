import React, { use, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import {asyncUpdateUsers,asyncDeleteUser} from '../store/actions/userActions'
import Footer from "../components/Footer"
const MyAccount = () => {
    const navigate=useNavigate()
    const dispatch=useDispatch()
    const user=useSelector((state)=>state.userReducer.users)
    const product=useSelector((state)=>state.productReducer.products)
    let totalBill=0
    product.forEach((prodSingle)=>{
        const cartItem=user.cart.find((item)=>item.id==prodSingle.id)
        if (cartItem){
            totalBill+=cartItem.quantity*prodSingle.price
        }
    })
    // console.log(product)
    // console.log(user.name)
    const [whichButton,setehichButton]=useState(0)
    const {reset,register,handleSubmit}=useForm({
        defaultValues:{
            name:user?.name,
            email:user?.email,
            photo:user?.photo
        }
    })

    const {register:cardRegister,handleSubmit:cardSubmit}=useForm()
    const {register:checkoutRegister,handleSubmit:checkoutSubmit}=useForm()

    const submitted=(updated_user)=>{
        if (updated_user?.new_password.trim()!==""){
            if (updated_user?.password===user?.password){
                if (updated_user?.new_password===updated_user?.confirm_password){
                    updated_user.password=updated_user?.new_password
                    delete updated_user?.new_password
                    delete updated_user?.confirm_password
                    dispatch(asyncUpdateUsers(updated_user,user.id))
                }
            }
            // console.log("wow")
            // console.log(updated_user)
        }
        else{
            // console.log("na")
            // console.log(updated_user)
            delete updated_user?.new_password
            delete updated_user?.confirm_password
            updated_user.password=user?.password
            dispatch(asyncUpdateUsers(updated_user,user.id))
        }

    }

    const deleteHandler=(val)=>{
        // console.log(val)
        if (val.value==='delete-my-account'){
            // console.log("deleted")
            dispatch(asyncDeleteUser(user.id))
        }
    }

    const cardHandler=(cardInfo)=>{
        const copyUser={...user,payment:[cardInfo]}
        // console.log(copyUser)
        dispatch(asyncUpdateUsers(copyUser,copyUser.id))
    }

    const increaseQuantity=(prod,index)=>{
        // const copyCart=[...user.cart]
        const copyUser={...user,cart:[...user.cart]}
        copyUser.cart[index]={...copyUser.cart[index],quantity:copyUser.cart[index].quantity+1}
        // console.log(copyUser)
        dispatch(asyncUpdateUsers(copyUser,copyUser.id))

    }

    const decreaseQuantity=(prod,index)=>{
        // const copyCart=[...user.cart]
        const copyUser={...user,cart:[...user.cart]}
        if (user.cart[index].quantity>0){
            copyUser.cart[index]={...copyUser.cart[index],quantity:copyUser.cart[index].quantity-1}
            // console.log(copyUser)
            dispatch(asyncUpdateUsers(copyUser,copyUser.id))
        }
        else{
            copyUser.cart.splice(index,1)
            dispatch(asyncUpdateUsers(copyUser,copyUser.id))
        }

    }

    const checkoutHandler=(val)=>{
        
        // console.log(val)
        // console.log(user)
        const copuUser={...user,checkout:[...(user.checkout || []),{...val,cart:user.cart}],cart:[]}
        console.log(copuUser)
        dispatch(asyncUpdateUsers(copuUser,copuUser.id))
    }

    useEffect(()=>{
        if (user){
            reset({
                name:user.name,
                email: user.email,
                photo: user.photo
            })
        }
    },[user,reset])
  return (
    <>
        <div className='px-[5%] py-[3%] '>
            <div className="main">
                <div className="top flex justify-between">
                    <div className="inner_left ">
                        <p className='flex gap-3'><span className='opacity-30'>Home /</span>  My Account</p>
                    </div>
                    <div className="inner_right">
                        <p>Welcome! <span className={`text-[#DB4444]`}>{user?.name}</span></p>
                    </div>
                </div>
                <div className="bottom mt-5">
                    <div className="inner_left grid grid-cols-2 items-start justify-between md:flex md:flex-col md:gap-3                                                                 ">
                        {/* elem */}
                        <div className="elem">
                            <h3 className='text-xl font-bold'>Manage My Account</h3>
                            <div className="ps flex flex-col">
                                <NavLink  onClick={()=>setehichButton(0)} className={`opacity-40  ${whichButton===0?"text-[#DB4444]":""}`}>My Profile</NavLink>
                                <NavLink onClick={()=>setehichButton(1)} className={`opacity-40  ${whichButton===1?"text-[#DB4444]":""}`}>My Payment Options</NavLink>
                                <NavLink  onClick={()=>setehichButton(2)} className={`opacity-40  ${whichButton===2?"text-[#DB4444]":""}`}>My Cart</NavLink>
                                <NavLink  onClick={()=>setehichButton(3)} className={`opacity-40  ${whichButton===3?"text-[#DB4444]":""}`}>checkout</NavLink>
                                <NavLink  onClick={()=>setehichButton(4)} className={`opacity-40  ${whichButton===4?"text-[#DB4444]":""}`}>Delete my account</NavLink>
                            </div>
                        </div>
                        {/* elem */}
                        <div className="elem">
                            <h3 className='text-xl font-bold'>My WishList</h3>
                            <div className="ps">
                                <NavLink onClick={()=>setehichButton(4)} className={`opacity-40  ${whichButton===4?"text-[#DB4444]":""}`}>Check Whishlist</NavLink>
                                
                            </div>
                        </div>
                    </div>

                    {/* condition0 */}
                    {whichButton===0?
                    <div className="inner_right mt-10">
                        <h3 className='text-[#DB4444]'>Edit the Profile</h3>
                        <form className='grid grid-cols-2 gap-4 mt-4' onSubmit={handleSubmit(submitted)}>

                            <div className="name flex flex-col gap-2">
                                <label for="name">First Name</label>
                                <input className='bg-[#F5F5F5] px-3 rounded py-1' {...register("name")} type="name" placeholder='Enter the name'/> 
                            </div>

                            <div className="email flex flex-col gap-2">
                                <label for="email">Email</label>
                                <input className='bg-[#F5F5F5] px-3 rounded py-1' {...register("email")} type="email" placeholder='Enter the email'/> 
                            </div>

                            <div className="photo flex flex-col gap-2">
                                <label for="name">photo url</label>
                                <input className='bg-[#F5F5F5] px-3 rounded py-1' {...register("photo")} type="name" placeholder='Enter the photo url'/> 
                            </div>

                            <div className="password flex flex-col gap-2">
                                <label for="password">password</label>
                                <input className='bg-[#F5F5F5] px-3 rounded py-1' {...register("password")} type="password" placeholder='Enter the password'/> 
                                <input className='bg-[#F5F5F5] px-3 rounded py-1' {...register("new_password")} type="password" placeholder='Enter the new password'/> 
                                <input className='bg-[#F5F5F5] px-3 rounded py-1' {...register("confirm_password")} type="password" placeholder='Confirm New Passwod'/> 
                            </div>
                            <button  className="px-5 py-2 rounded bg-orange-500 w-fit">Update </button>

                            

                            
                        </form>
                    </div>:""}

                    {/* condition1 payment option */}
                    {whichButton===1?
                    <div className='flex flex-col md:items-center p mt-10'>
                        <div className="all shadow-[0_6px_20px_rgba(0,0,0,0.2)] p-5 rounded">

                            <div className="img">
                                <img className='w-[500px]' src="/images/mastercard.jpg" alt="" />
                            </div>

                            {/* form */}
                            <form onSubmit={cardSubmit(cardHandler)} className='flex flex-col gap-3 px-14'>
                                {/* cardholder name */}
                                <div className="card flex flex-col gap-1">
                                    <label className="opacity-40" for="name">Card Holder Name</label>
                                    <input {...cardRegister("holder_name")} className='bg-[#F5F5F5] p-1 rounded' type="text" id='name' placeholder='Name' />
                                </div>
                                {/* cardholder TYPE */}
                                <div className="card flex flex-col gap-1">
                                    <label className="opacity-40" for="type">Card Type</label>
                                    <select {...cardRegister("card_type")} className='bg-[#F5F5F5] p-1 rounded' type="text" id='type' >
                                        <option value="mastercard">mastercard</option>
                                        <option value="visacard">visacard</option>
                                    </select>
                                </div>
                                {/* cardholder number */}
                                <div className="card flex flex-col gap-1">
                                    <label className="opacity-40" for="number">Card Holder Name</label>
                                    <input {...cardRegister("card_number")} className='bg-[#F5F5F5] p-1 rounded' type="text" id='number' placeholder='XXXX XXXX XXXX XXXX' />
                                </div>
                                <div className="two_elem flex flex-col gap-5 md:flex-row">
                                    {/* cardholder exp */}
                                    <div className="card flex flex-col gap-1">
                                        <label className="opacity-40" for="exp">Exp Date</label>
                                        <input {...cardRegister("exp_date")} className='bg-[#F5F5F5] p-1 rounded' type="text" id='exp' placeholder='11/26' />
                                    </div>
                                    {/* cardholder name */}
                                    <div className="card flex flex-col gap-1">
                                        <label className="opacity-40" for="cvv">CVV</label>
                                        <input {...cardRegister("cvv")} className='bg-[#F5F5F5] p-1 rounded' type="text" id='cvv' placeholder='XXX' />
                                    </div>
                                </div>
                                    <button className='w-fit bg-[#DB4444] text-[#FAFAFA] px-5 py-2 rounded'>Submit</button>
                            </form>
                        </div>
                    </div>:""}

                    {/* condition2 card*/}
                    {whichButton===2?
                    <div className="inner_right mt-10 flex flex-col gap-4">
                        <div className="first_line grid grid-cols-4 gap-3 px-4 py-4 shadow-[0_6px_20px_rgba(0,0,0,0.2)]">
                            <p>Product</p>
                            <p>Price</p>
                            <p>Quantity</p>
                            <p>Subtotal</p>
                        </div>
                        
                        {/* products */}
                        {product.map((prodSingle,index)=>{
                            const cartItem=user.cart.find((userCart)=>userCart.id==prodSingle.id)
                            const index_loc=user.cart.findIndex((userCart)=>userCart.id==prodSingle.id)
                            if (!cartItem){
                                return null
                            }
                            return(
                                <div className="first_line grid grid-cols-4 gap-3  px-4 py-4 shadow-[0_6px_20px_rgba(0,0,0,0.2)] md:gap-6">
                                    <div className='flex items-center gap-4'>
                                        <img className='w-[40px] hidden md:flex' src={prodSingle.image} alt="" />
                                        <p>{prodSingle.title}</p>
                                    </div>
                                    <p className='flex items-center'>{prodSingle.price}</p>
                                    <div className='flex items-center gap-1'>
                                        <button onClick={()=>decreaseQuantity(cartItem,index_loc)} className='text-xl'>-</button>
                                        <p className='text-xl bg-[#F5F5F5] px-2 rounded'>{cartItem.quantity}</p>
                                        <button onClick={()=>increaseQuantity(cartItem,index_loc)} className='text-xl'>+</button>
                                    </div>
                                    <p className='flex items-center'>{cartItem.quantity*prodSingle.price}</p>
                                </div>
                            )
                        })}

                        <div className="buttons mt-4">
                            <button onClick={()=>navigate("/#products")} className='border border-black px-5 py-2 rounded '>Return To Shop</button>
                        </div>

                        {/* coupon code */}
                        <div className="last mt-4 md:flex justify-between items-start gap-4">
                            <div className="left md:w-[30%]">
                                <form action="" className='flex gap-3'>
                                    <input type="text" placeholder='Coupon Code' className='px-3 border-black border-1 rounded' />
                                    <button className='bg-[#DB4444] text-[#FAFAFA] px-5  rounded'>Apply Coupon</button>
                                </form>
                            </div>
                            <div className="right border border-black p-2 py-5 mt-6 rounded flex flex-col gap-3 md:w-[50%] md:m-0">
                                <h3 className='font-bold text-xl'>Cart Total</h3>
                                <div className="elem flex justify-between">
                                    <p>Subtotal</p>
                                    <p>${totalBill}</p>
                                </div>
                                <div className="line h-[1px] bg-black opacity-50"></div>
                                <div className="elem flex justify-between">
                                    <p>Shipping</p>
                                    <p>Free</p>
                                </div>
                                <div className="line h-[1px] bg-black opacity-50"></div>

                                <div className="elem flex justify-between">
                                    <p>Subtotal</p>
                                    <p>${totalBill}</p>
                                </div>
                                <button onClick={()=>setehichButton(3)} className='px-5 py-2 bg-[#DB4444] text-[#FAFAFA] self-center'>Process to checkout</button>
                                
                            </div>
                        </div>
                    </div>:""}

                     {/* condition3 checkout*/}
                    {whichButton===3?
                    <div className="inner_right mt-10">
                        <h3 className='text-3xl'>Billing Details</h3>
                        <form className='flex flex-col md:grid md:grid-cols-2 gap-4 mt-4' onSubmit={checkoutSubmit(checkoutHandler)}>

                            <div className="left">

                                <div className="name flex flex-col gap-3 w-fit">
                                    <label className='w-fit flex  gap-2 opacity-45' for="name">First name below:</label>
                                    <input className='bg-[#F5F5F5] px-3 rounded py-1' {...checkoutRegister("name")} id='name' type="name" placeholder=''/> 
                                </div>
                                {/* elem */}
                                <div className="name flex flex-col gap-3 w-fit">
                                    <label className='w-fit flex  gap-2 opacity-45' for="company">Company Name</label>
                                    <input className='bg-[#F5F5F5] px-3 rounded py-1' {...checkoutRegister("Company")} id='company' type="name" placeholder=''/> 
                                </div>
                                {/* elem */}
                                <div className="name flex flex-col gap-3 w-fit">
                                    <label className='w-fit flex  gap-2 opacity-45' for="Street">Street Address</label>
                                    <input className='bg-[#F5F5F5] px-3 rounded py-1' {...checkoutRegister("street")} id='Street' type="name" placeholder=''/> 
                                </div>
                                {/* elem */}
                                <div className="name flex flex-col gap-3 w-fit">
                                    <label className='w-fit flex  gap-2 opacity-45' for="apartment">Apartment, floor, etc. (optional)</label>
                                    <input className='bg-[#F5F5F5] px-3 rounded py-1' {...checkoutRegister("apartment")} id='apartment' type="name" placeholder=''/> 
                                </div>
                                {/* elem */}
                                <div className="name flex flex-col gap-3 w-fit">
                                    <label className='w-fit flex  gap-2 opacity-45' for="City">Town/City</label>
                                    <input className='bg-[#F5F5F5] px-3 rounded py-1' {...checkoutRegister("city")} id='City' type="name" placeholder=''/> 
                                </div>
                                {/* elem */}
                                <div className="name flex flex-col gap-3 w-fit">
                                    <label className='w-fit flex  gap-2 opacity-45' for="Phone">Phone Number</label>
                                    <input className='bg-[#F5F5F5] px-3 rounded py-1' {...checkoutRegister("phone")} id='Phone' type="name" placeholder=''/> 
                                </div>
                                {/* elem */}
                                <div className="name flex flex-col gap-3 w-fit">
                                    <label className='w-fit flex  gap-2 opacity-45' for="Email">Email Address</label>
                                    <input className='bg-[#F5F5F5] px-3 rounded py-1' {...checkoutRegister("email")} id='Email' type="email" placeholder=''/> 
                                </div>
                            </div>
                            {/* elem */}

                        
                        <div className="right">

                            {product.map((prodSingle,index)=>{
                                const cartItem=user.cart.find((userCart)=>userCart.id==prodSingle.id)
                                const index_loc=user.cart.findIndex((userCart)=>userCart.id==prodSingle.id)
                                if (!cartItem){
                                    return null
                                }
                                return(
                                    <div className="first_line flex justify-between mt-6 py-2 md:w-[70%] md:mb-4">
                                        <div className='flex items-center gap-4'>
                                            <img className='w-[40px] flex' src={prodSingle.image} alt="" />
                                            <p>{prodSingle.title}</p>
                                        </div>
                                        
                                    
                                        <p className='flex items-center'>{cartItem.quantity*prodSingle.price}</p>
                                    </div>
                                )
                            })}
                            <div className="right  p-2 py-5 mt-6 rounded flex flex-col gap-3 md:w-[70%] md:m-0 ">
                                    <h3 className='font-bold text-xl md:text-3xl'>Cart Total</h3>
                                    <div className="elem flex justify-between">
                                        <p>Subtotal</p>
                                        <p>${totalBill}</p>
                                    </div>
                                    <div className="line h-[1px] bg-black opacity-20"></div>
                                    <div className="elem flex justify-between">
                                        <p>Shipping</p>
                                        <p>Free</p>
                                    </div>
                                    <div className="line h-[1px] bg-black opacity-20"></div>

                                    <div className="elem flex justify-between">
                                        <p>Subtotal</p>
                                        <p>${totalBill}</p>
                                    </div>
                                    
                                </div>
                        
                            <div className="radio flex gap-3    flex-col">
                                <label className='flex gap-2'>
                                    <input type="radio" value="card" {...checkoutRegister("payment_type")} />
                                    Card
                                    <div className="images flex mx-10 gap-1">
                                        <img src="/images/Bkash.png" alt="" />
                                        <img src="/images/Visa.png" alt="" />
                                        <img src="/images/Mastercard.png" alt="" />
                                        <img src="/images/Nagad.png" alt="" />
                                    </div>
                                </label>
                                <label className='flex gap-2'>
                                    <input type="radio" value="cash" {...checkoutRegister("payment_type")} />
                                    Cash
                                </label>

                            </div>
                            <button className='px-5 py-2 bg-[#DB4444] text-[#FAFAFA] w-fit rounded mt-5'>Place order</button>
                        </div>
                    </form>

                        
                    </div>:""}

                    {/* condition4 delete*/}
                    {whichButton===4?
                    <div className="inner_right mt-10">
                        <h3 className='text-[#DB4444]'>Delete my Profile</h3>
                        <form className='flex flex-col gap-4 mt-4' onSubmit={handleSubmit(deleteHandler)}>

                            <div className="name flex flex-col gap-3 w-fit">
                                <label className='w-fit flex  gap-2' for="name">Write <span className='text-[#db44449a]'>delete-my-account</span> below:</label>
                                <input className='bg-[#F5F5F5] px-3 rounded py-1' {...register("value")} type="name" placeholder='delete-my-account'/> 
                            </div>

                        
                            <button  className="px-5 py-2 rounded bg-red-500 w-fit">Delete </button>

                            

                            
                        </form>
                    </div>:""}

                    {/* condtion5 */}
                </div>
            </div>
        </div>
        <Footer/>
    </>

  )
}

export default MyAccount
