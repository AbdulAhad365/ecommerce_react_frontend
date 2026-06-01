import { createSlice } from "@reduxjs/toolkit";

const initialState={
    allproducts:[]
}
const cardSlice=createSlice({
    name:"card",
    initialState,
    reducers:{
        loadcard:(state,action)=>{
            state.allproducts=action.payload
            
        }
    }

})
export const {loadcard}=cardSlice.actions
export default cardSlice.reducer