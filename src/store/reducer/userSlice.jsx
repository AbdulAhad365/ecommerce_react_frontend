import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const initialState={
    users:[],
    user:null
}

const userSlice=createSlice({
    name:"user",
    initialState,
    // only reducer can store the data in the state
    reducers:{
        // load user not function it is action and action always dispatch
        // LOAD-USER: (data from ui) -> (api) -> function(loaduser)-> add in state
        // state is itself the initial state, action is the data which same from outside from actions when async or directly from the components
        // 
        loaduser:(state,action)=>{
            state.users=action.payload
            state.user=action.payload
        }
    }
})
export const { loaduser }=userSlice.actions
export default userSlice.reducer