import React from 'react'
import { useParams,useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { asyncDeleteProduct } from "../store/actions/productActions";
import { asyncUpdateUsers } from "../store/actions/userActions";

const Card = () => {
    const prodID=useParams()
    const allProd=useSelector((state)=>state.productReducer.products)
    const user=useSelector((state)=>state.userReducer.users)
    const findProd=allProd.find((prod)=>prod.id===prodID.id)
    // console.log(user)
    const dispatch=useDispatch()
    const navigate=useNavigate()  
    // deletehandler
    const deleteHandler=()=>{
       dispatch(asyncDeleteProduct(prodID.id));
       navigate('/products')
     }
    const cardHandler=(product)=>{
      const obj={id:prodID.id,quantity:1}
      console.log(user.cart)
      // first run a loop through card and check if prod already exists
      const checkProdExist=user.cart.findIndex((val)=>val.id==prodID.id)
      console.log(checkProdExist)
      if (checkProdExist===-1){
        const updatedCard=[...user.cart,obj]
        const updatedUser={...user,cart:updatedCard}
        console.log(user)
        dispatch(asyncUpdateUsers(updatedUser,user.id))
      }
      else{
        const quantityProd=(user.cart[checkProdExist].quantity)+1
        console.log(quantityProd)
        obj.quantity+=1
        const updatedCard=user.cart.map((item)=>{
          if (item.id===prodID.id){
            return{
              ...item,quantity:item.quantity+1
            }
          }
          return item
        })
        const updatedUser={...user,cart:updatedCard}
        console.log(user)
        dispatch(asyncUpdateUsers(updatedUser,user.id))
      }

      }
  return (
    <div className="w-full  flex flex-col mt-2 items-center md:items-start md:flex-row md: ">
      <div className="left w-1/1 flex justify-center items-center">
        <img
          className=" w-[30rem] h-[30rem] object-cover md:mt-[10%] max-w-md md:p-0  bg-[#ebd5d5b2] "
          src={findProd?.image}
          alt=""
        />
      </div>

      <div className="right mt-[5%] md:mt-0 font-bold p-4 flex flex-col gap-2 mx-[9%]  md:w-1/2 md:mt-[3%] md:py-4 md:pt-[10px] mx-[4%] rounded md:gap-6 md:px-[5%] bg-amber-100">
        <h1 className="text-2xl md:text-4xl">
          {findProd?.title} ( {findProd?.rating}/5 )
        </h1>
        <p className="text-md">{findProd?.description}</p>
        <div className="flex justify-between">
          <p className="bg-[#c97b7b] w-fit px-4 py-1 rounded">
            {findProd?.category}
          </p>
          <p>$ {findProd?.price}</p>
        </div>
        
          <div className="flex justify-center mt-9">
            {user?.isAdmin && (<Link
              to={`/admin/Edit-product/${prodID.id}`}
              className="px-5 py-1 bg-yellow-600  rounded active:scale-95"
            >
              Edit
            </Link>)}
            <button
              onClick={cardHandler}
              className="px-5 py-1 bg-gray-300 mx-4 rounded active:scale-95"
            > Cart</button>
            {user?.isAdmin && (<button
              onClick={deleteHandler}
              className="px-5 py-1 bg-red-600 rounded active:scale-95"
            >
              Delete
            </button>)}
          </div>
        
      </div>
    </div>
  );
}

export default Card
