import axios from "../../api/Axiosconfig";
import { loadproduct } from "../reducer/productSlice";

export const asyncgetproducts = () => async (dispatch, getState) => {
  try {
    // console.log(getState)
    const { data } = await axios.get("/products");
    dispatch(loadproduct(data));
  } catch (error) {
    console.log(error);
  }
};

export const asyncCreateProduct = (product) => async (dispatch, getState) => {
  try {
    const res = await axios.post("/products", product);
    dispatch(asyncgetproducts());
  } catch (error) {
    console.log(error);
  }
};

export const asyncUpdateProduct =
  (product, id) => async (dispatch, getState) => {
    try {
      const res = await axios.patch("/products/" + id, product);
      dispatch(asyncgetproducts());
    } catch (error) {
      console.log(error);
    }
  };

export const asyncDeleteProduct =
  (id) => async (dispatch, getState) => {
    try {
      const res = await axios.delete("/products/" + id);
      dispatch(asyncgetproducts());
    } catch (error) {
      console.log(error);
    }
  };