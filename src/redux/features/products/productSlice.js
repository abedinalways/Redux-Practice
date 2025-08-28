import { createSlice } from "@reduxjs/toolkit";
const initialState = [
  {
    id: 1,
    name: 't-shirt',
    price: 400,
    description: 'for all men and women',
    size: ['sm', 'md', 'lg', 'xl', '2xl', '4xl'],
  },
  {
    id: 2,
    name: 't-shirt',
    price: 400,
    description: 'for all men and women',
    size: ['sm', 'md', 'lg', 'xl', '2xl', '4xl'],
  },
  {
    id: 3,
    name: 't-shirt',
    price: 400,
    description: 'for all men and women',
    size: ['sm', 'md', 'lg', 'xl', '2xl', '4xl'],
  }
]
const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.push({
        id: state.length > 0 ? state[state.length-1].id : 1,
        ...action.payload
      })
    }
  }
})

export const { addProduct } = productSlice.actions;
export default productSlice.reducer;