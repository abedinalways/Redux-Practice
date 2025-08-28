import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existingProduct = state.find(product => product.productId === action.payload.id);
      if (existingProduct) {
        alert('already added to cart')
      }
      else {
        state.push({
          ...action.payload,
          id: Date.now(),
          quantity: 1,
          productId:action.payload.id
        })
      }
    }
  }
})


//export 
export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;