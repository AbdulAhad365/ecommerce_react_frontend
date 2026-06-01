import { Route,Routes } from "react-router-dom";

import React from 'react'
import Home from "../pages/Home";
import About from "../pages/About";
import Products from "../pages/Products";
import Pagenotfound from "../pages/Pagenotfound";
import Login from "../pages/Login"; 
import Contact from "../pages/Contact"; 
import Logout from "../pages/Logout"; 
import Register from "../pages/Register";
import Card from "../pages/Card";
import CreateProduct from "../pages/admin/CreateProduct"
import AdminProtectedRoute from "./protected/AdminProtectedRoute";
import UserProtectedRoute from "./protected/userProtectedRoute";
import UpdateProduct from "../pages/admin/UpdateProduct";
import DeleteProduct from "../pages/admin/DeleteProduct";
import MyAccount from "../pages/MyAccount";
import AllProducts from "../pages/AllProducts";
const Mainroutes = () => {
  return (
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/allproducts" element={<AllProducts/>}/>
        <Route path="/about" element={<UserProtectedRoute><About/></UserProtectedRoute>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/logout" element={
          
          <Logout/>
          }/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/admin/create-product" element={
            <AdminProtectedRoute>
              <CreateProduct/>
            </AdminProtectedRoute>}/>

            {/* edit product */}
        <Route path="/admin/Edit-product/:id" element={
            <AdminProtectedRoute>
              <UpdateProduct/>
            </AdminProtectedRoute>}/>

            {/* delete product */}
          <Route path="/admin/delete-product/:id" element={
            <AdminProtectedRoute>
              <DeleteProduct/>
            </AdminProtectedRoute>}/>
        <Route path="/product/:id" element={<Card/>}/>

        {/* manage account */}
        <Route path="/user/manage_account" element={<UserProtectedRoute><MyAccount/></UserProtectedRoute>}/>
        <Route path="*" element={<Pagenotfound/>}/>
      </Routes>
  )
}

export default Mainroutes
