import { configureStore } from '@reduxjs/toolkit'
import userSlice from './reducer/userSlice'
import productSlice from './reducer/productSlice'
import cardSlice from './reducer/cardSlice'
 export const store = configureStore({
  reducer: {
    userReducer:userSlice,
    productReducer:productSlice,
    cardReducer:cardSlice
  },
})