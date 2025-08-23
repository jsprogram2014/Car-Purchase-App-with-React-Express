import { configureStore } from '@reduxjs/toolkit';
import carsReducer from './features/cars/carsSlice.js';
import cartReducer from './features/cart/cartSlice.js';


export default configureStore({
reducer: {
cars: carsReducer,
cart: cartReducer
}
});