import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
const products = () => {
  const all_products=useSelector((state)=>state.productReducer.products)
  // pagination
  const [itemsPerPage, setItemsPerPage]=useState(5);
  const [page,setPage]=useState(1)
  const start=(page-1)*itemsPerPage
  const end=start+itemsPerPage
  const currentItems=all_products.slice(start,end)

    // console.log(all_products)
    const renderproduct=currentItems.map((single_prod)=>{
      return (
        
        <Link to={`/product/${single_prod.id}`} className='md:w-1/6 w-full h-full p-4 bg-[#ebd5d5b2] flex flex-col gap-2' key={single_prod.id}>
          <img className='w-[250px] h-[250px] object-cover self-center' src={single_prod.image} alt="" />
          <h1 className='text-xl self-center'>{single_prod.title.slice(0,20)}</h1>
          <h3>{`${single_prod.description.slice(0,25)}...`}</h3>
          <div className='flex justify-between items-center'>
            <p className='px-4 py-1 rounded bg-[#c97b7b]'>{single_prod.category}</p>
            <p><span className='font-bold'>$</span>{single_prod.price}</p>
          </div>
          </Link>
      )
    })

    useEffect(()=>{
      const handleEvent=()=>{
        if (window.innerWidth<768){
          setItemsPerPage(1)
        }
        else{
          setItemsPerPage(5)
        }
      }
      handleEvent()
      window.addEventListener("resize",handleEvent)
      return ()=> window.removeEventListener("resize",handleEvent)
    },[])
  return (
    <div className='mb-30'>
      <div className="this_month px-[5%] flex gap-3 items-center mb-2">
        <img src="/images/red_rec.png" alt="img" />
        <h3 className="text-[#DB4444] font-bold text-xl">This month</h3>
      </div>
      <div className="flex justify-between px-4 md:px-[5%] mb-3 md:mb-5">
        <h1 className="text-3xl font-bold">Best Selling Products</h1>
        <div className="">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="bg-[#ebd5d5b2] rounded-full mr-2"
          >
            <img src="/images/arrow-left.png" alt="" />
          </button>
          <button
            onClick={() =>
              setPage((p) => (end < all_products.length ? p + 1 : p))
            }
            className="bg-[#ebd5d5b2] rounded-full"
          >
            <img src="/images/arrow-right.png" alt="" />
          </button>
        </div>
      </div>
      <div className="flex flex-wrap flex-col md:flex-row gap-4 md:justify-center m-4">
        {all_products.length > 0 ? renderproduct : "loading..."}
      </div>
    </div>
  );}

export default products


// import React, { useState } from "react";

// const Products = () => {
//   const products = [
//     { id: 1, name: "Bag 1" },
//     { id: 2, name: "Bag 2" },
//     { id: 3, name: "Bag 3" },
//     { id: 4, name: "Bag 4" },
//     { id: 5, name: "Bag 5" },
//     { id: 6, name: "Bag 6" },
//     { id: 7, name: "Bag 7" },
//     { id: 8, name: "Bag 8" },
//   ];

//   const itemsPerPage = 5;
//   const [page, setPage] = useState(1);

//   const start = (page - 1) * itemsPerPage;
//   const end = start + itemsPerPage;

//   const currentItems = products.slice(start, end);

//   return (
//     <div>
//       {/* PRODUCTS */}
//       {currentItems.map((item) => (
//         <div key={item.id}>{item.name}</div>
//       ))}

//       {/* PREV BUTTON */}
//       <button
//         onClick={() =>
//           setPage((p) => Math.max(p - 1, 1))
//         }
//       >
//         Prev
//       </button>

//       {/* NEXT BUTTON */}
//       <button
//         onClick={() =>
//           setPage((p) =>
//             end < products.length ? p + 1 : p
//           )
//         }
//       >
//         Next
//       </button>
//     </div>
//   );
// };

// export default Products; 