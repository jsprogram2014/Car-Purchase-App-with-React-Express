import express from 'express';
import cors from 'cors';
import axios from 'axios';


const app = express();
app.use(cors());


// Fetch lightweight automotive products (includes image URLs)
app.get('/api/cars', async (req, res) => {
try {
const { data } = await axios.get(
'https://dummyjson.com/products/category/automotive?limit=8&select=title,price,brand,description,thumbnail,images'
);


// Map to a simple "car" shape expected by the client
const cars = data.products.map((p) => ({
id: p.id,
make: p.brand || 'Generic',
model: p.title,
price: p.price,
imageUrl: p.thumbnail || (p.images && p.images[0]) || '',
description: p.description
}));


res.json({ cars });
} catch (err) {
console.error(err.message);
res.status(500).json({ error: 'Failed to fetch cars' });
}
});

const PORT = process.env.PORT || 5174; // avoid clashing with Vite
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));