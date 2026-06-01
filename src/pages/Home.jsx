import React, { useEffect } from 'react'
import Footer from '../components/Footer'
import NewArrival from "../components/NewArrival";
import Products from "./Products";
import Banner from '../components/Banner';
import Section1 from '../components/Section1';
import { useLocation } from 'react-router-dom';

const Home = () => {
  const location=useLocation()
  useEffect(()=>{
    if (location.hash==="#products"){
      document.getElementById("products")?.scrollIntoView({behavior:"smooth"})
    }
  },[location])
  return (
    <>
      <Section1/>
      <Banner/>
      <div id="products">
        <Products/>
      </div>
      <NewArrival/>
      <Footer/>
    </>
  )
}

export default Home
