import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice.js';
import card from './CarCard.module.css';


const fallbackFor = (car) => `https://picsum.photos/seed/${encodeURIComponent(car.make + '-' + car.model)}/600/360`;


export default function CarCard({ car }) {
    const d = useDispatch();
    return (
        <div className={card.card}>
            <div className={card.imgWrap}>
                <img
                    src={car.imageUrl}
                    alt={car.model}
                    className={card.cardImg}
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallbackFor(car); }}
                />
                <span className={card.priceBadge}>${car.price.toLocaleString()}</span>
            </div>
            <div className={card.cardBody}>
                <h3 className={card.cardTitle}>{car.make} • {car.model}</h3>
                <p className="muted">{car.description}</p>
                <div className={card.actions}>
                    <button className="btn btn-primary" onClick={() => d(addToCart(car))}>Add to cart</button>
                </div>
            </div>
        </div>
    );
}