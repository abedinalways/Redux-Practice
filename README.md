at first , rap the main.js with redux toolkit provider
then, create a store and configure this store by redux toolkit
const store = configureStore({
  reducer: {
    products: productReducer,
    carts: cartReducer,
  }
})
then create feature. into this feature create slice
slice: 
const initialState=[]
const cartSlice=createSlice({
  name:'cart',
  initialState:[],
  reducers:{
    addToCart:(state, action)=>{
      state.push({
      logic...
      ...action.payload
      })
    }
  }
})


then dispatch(action) where event handling/occurs

in button//

const dispatch=useDispatch();
const handleCart=()=>{
  dispatch(addToCart(product))
}

lastly.......
in cart amount showing
const carts=useSelection((state)=>state.carts)
const cartNumber=carts.reduce((total, product)=>total+product,0)
reduce method=> array turns to an amount