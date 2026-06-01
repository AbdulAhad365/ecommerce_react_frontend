import axios from "../../api/Axiosconfig";
import { loadcard } from '../reducer/cardSlice'

export const asyncGetAllProducts=()=>async (dispatch, getState)=>{
    try{
        const {data}=await axios.get("/allproducts")
        console.log(data)
        dispatch(loadcard(data))
    }
    catch(error){
        console.log(error)
    }
}