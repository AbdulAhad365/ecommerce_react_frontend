import { createSlice } from "@reduxjs/toolkit";



const initialState={
    products:[]
}

const productSlice=createSlice({
    name:"admin",
    initialState,
    reducers:{
        loadproduct:(state,action)=>{
            // console.log(action)
            state.products=action.payload

        }
    }
})
export const {loadproduct}=productSlice.actions
export default productSlice.reducer