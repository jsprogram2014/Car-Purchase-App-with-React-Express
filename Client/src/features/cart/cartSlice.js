import { createSlice } from '@reduxjs/toolkit';


const cartSlice = createSlice({
name: 'cart',
initialState: { items: {} }, // {id: {car, qty}}
reducers: {
addToCart: (state, action) => {
const car = action.payload;
const existing = state.items[car.id];
state.items[car.id] = { car, qty: existing ? existing.qty + 1 : 1 };
},
removeFromCart: (state, action) => {
delete state.items[action.payload];
},
clearCart: (state) => {
state.items = {};
}
}
});


export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;