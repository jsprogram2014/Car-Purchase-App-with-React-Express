import express from 'express';
import cors from 'cors';


const app = express();
app.use(cors());


// --- Simple static data: no external API calls ---
const cars = [
    {
        id: 'toyota-corolla',
        make: 'Toyota',
        model: 'Corolla',
        price: 22990,
        imageUrl: 'https://toyotacanada.scene7.com/is/image/toyotacanada/toyota-2026-gallery-corolla-hybrid-le-white-front-l',
        description: 'Reliable compact sedan.'
    },
    {
        id: 'honda-civic',
        make: 'Honda',
        model: 'Civic',
        price: 23990,
        imageUrl: 'https://media.ed.edmunds-media.com/honda/civic/2026/oem/2026_honda_civic_sedan_si_fq_oem_1_1280.jpg',
        description: 'Popular compact with great MPG.'
    },
    {
        id: 'ford-mustang',
        make: 'Ford',
        model: 'Mustang',
        price: 35990,
        imageUrl: 'https://www.ford.ca/is/image/content/dam/na/ford/en_ca/images/mustang/2025/dm/_S5A3247_V4_ST.tif?croppathe=1_21x9&wid=1920&fmt=webp',
        description: 'Iconic American muscle car.'
    },
    {
        id: 'tesla-model-3',
        make: 'Tesla',
        model: 'Model 3',
        price: 41990,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/91/2019_Tesla_Model_3_Performance_AWD_Front.jpg',
        description: 'All-electric sedan with tech-first interior.'
    },
    {
        id: 'bmw-3-series',
        make: 'BMW',
        model: '3 Series',
        price: 44990,
        imageUrl: 'https://hips.hearstapps.com/hmg-prod/images/2025-bmw-3-series-109-66562dcbe3d2b.jpg',
        description: 'Sporty compact luxury sedan.'
    },
    {
        id: 'audi-a4',
        make: 'Audi',
        model: 'A4',
        price: 43990,
        imageUrl: 'https://pictures.dealer.com/r/rockvilleaudiaoa/1234/fd5a14d2129d49c78185ca9080de6305.jpg?impolicy=downsize_bkpt&w=410',
        description: 'Refined interior, smooth quattro drive.'
    },
    {
        id: 'toyota-rav4',
        make: 'Toyota',
        model: 'RAV4',
        price: 30990,
        imageUrl: 'https://www.topgear.com/sites/default/files/2024/09/Toyota-RAV4-Hybrid-036.jpg',
        description: 'Top-selling compact SUV.'
    },
    {
        id: 'honda-crv',
        make: 'Honda',
        model: 'CR-V',
        price: 31990,
        imageUrl: 'https://di-uploads-pod25.dealerinspire.com/hondaofcolumbia/uploads/2020/06/A-2020-Honda-CR-V-Touring-parked-on-a-rooftop-in-a-city.png',
        description: 'Roomy SUV with great resale value.'
    }
];


app.get('/api/cars', (_req, res) => {
    res.json({ cars });
});


const PORT = process.env.PORT || 5174;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));