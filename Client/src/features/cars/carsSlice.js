import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


export const fetchCars = createAsyncThunk('cars/fetch', async () => {
const base = import.meta.env.VITE_API_URL || 'http://localhost:5174';
const { data } = await axios.get(`${base}/api/cars`);
return data.cars;
});


const carsSlice = createSlice({
name: 'cars',
initialState: { items: [], status: 'idle', error: null },
reducers: {},
extraReducers: (builder) => {
builder
.addCase(fetchCars.pending, (state) => {
state.status = 'loading';
})
.addCase(fetchCars.fulfilled, (state, action) => {
state.status = 'succeeded';
state.items = action.payload;
})
.addCase(fetchCars.rejected, (state, action) => {
state.status = 'failed';
state.error = action.error.message;
});
}
});


export default carsSlice.reducer;