import { toast } from 'react-toastify'
import axios from '../../api/Axiosconfig'
import { loaduser } from '../reducer/userSlice'
 
export const asyncCurrentUser=()=>async(dispatch,getUsers)=>{
    try{
        const user=JSON.parse(localStorage.getItem("user"))
        if (user){
            dispatch(loaduser(user))
        }
        else{
           console.log("user not logged in")
        }
    }
    catch(error){
        toast.error(error)
    }
}

export const asyncLogoutUsers=()=>async(dispatch,getUsers)=>{
    try{
        localStorage.removeItem("user")
        console.log("user logged out")
        dispatch(loaduser(null))
     
    }
    catch(error){
        toast.error(error)
    }
}

export const asyncgetusers=(user)=>async(dispatch,getUsers)=>{
    try{
        const res=await axios.get(`/users`)
        const ifExistsUser= res.data.find((u)=>u.email===user.email && u.password===user.password)
         if(ifExistsUser){
            // toast.success(`${ifExistsUser.name} welcome`)
            console.log("Login Success")
            console.log(ifExistsUser)
            localStorage.setItem("user",JSON.stringify(ifExistsUser))
            dispatch(loaduser(ifExistsUser))
        }
        else{
            console.log("Invalid Credentials")
        }
    }
    catch(error){
        toast.error(error)
    }
}

export const asyncloadusers=()=>async(dispatch,getState)=>{
    try{
        const {data}=await axios.get("/users")
        dispatch(loaduser(data))
    }
    catch(error){
        console.log(error)
    }
}

export const asyncUpdateUsers =(user, id) => async (dispatch, getState) => {
    
    try {
      console.log(id)
      const res = await axios.patch("/users/" + id, user);
      dispatch(asyncgetusers(user));

    } catch (error) {
      console.log(error);
    }

  };


export const asyncUpdateCard =(user, id) => async (dispatch, getState) => {
    try {
      console.log(id)
      const res = await axios.put("/users/" + id, user);
      dispatch(loaduser(res.data));
      localStorage.setItem("user",JSON.stringify(res.data))

    } catch (error) {
      console.log(error);
    }
  };


  export const asyncDeleteUser =(id) => async (dispatch, getState) => {
    try {
      console.log(id)
      const res = await axios.delete("/users/" + id);
      dispatch(asyncLogoutUsers());
      toast.success("user has been deleted")
    } catch (error) {
      console.log(error);
    }
  };
export const asynccreateusers=(user)=>async (dispatch,getState)=>{
    try{
        // console.log(getState())
        // const res=await axios.get('/users')
        const res=await axios.post('/users',user)
        dispatch(asyncloadusers())
    }
        
    catch(error){
        // console.log(error)
        toast.error(error)

    }
}
