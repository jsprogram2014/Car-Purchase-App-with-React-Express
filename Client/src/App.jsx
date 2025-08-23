import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCars } from './features/cars/carsSlice.js';
import CarCard from './components/CarCard.jsx';
import Cart from './components/Cart.jsx';
import styles from './App.module.css';


export default function App() {
    const d = useDispatch();
    const { items, status, error } = useSelector(s => s.cars);


    const [query, setQuery] = useState('');
    const [makeFilter, setMakeFilter] = useState('all');


    useEffect(() => { d(fetchCars()); }, [d]);


    const makes = useMemo(() => {
        const set = new Set(items.map(c => c.make));
        return ['all', ...Array.from(set)];
    }, [items]);


    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return items.filter(c => {
            const byMake = makeFilter === 'all' || c.make === makeFilter;
            const byQuery = !q || `${c.make} ${c.model}`.toLowerCase().includes(q);
            return byMake && byQuery;
        });
    }, [items, query, makeFilter]);


    return (
        <div className="container">
            <header className={styles.header}>
                <div className={styles.brand} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', gap: '12px', padding: '6px 12px', margin: '0 auto', cursor: 'default' }} > <span className={styles.logo} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '14px', fontSize: '28px', background: 'linear-gradient(135deg, #ef4444, #f59e0b)', boxShadow: '0 10px 24px rgba(0,0,0,.25), inset 0 0 0 1px rgba(255,255,255,.06)', transform: 'translateZ(0)' }} aria-label="Car logo" > 🚗 </span> <h1 onClick={(e) => { e.preventDefault(); window.location.reload(); }} title="Reload page" style={{ margin: 0, textAlign: 'center', fontFamily: "'Bebas Neue','Poppins',ui-sans-serif,system-ui", fontWeight: 700, fontSize: 'clamp(28px, 4.5vw, 56px)', letterSpacing: '1px', lineHeight: 1, backgroundImage: 'linear-gradient(90deg, var(--accent, #4f46e5), var(--accent-2, #22d3ee))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', textDecoration: 'none', cursor: 'pointer', textShadow: '0 1px 0 rgba(255,255,255,0.05)' }} > Car Purchase </h1> </div>
            </header>


            <div className={styles.layout}>
                <main>
                    {status === 'loading' && (
                        <div className={styles.grid}>
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className={`skeleton-card`}>
                                    <div className="skeleton skeleton-img" />
                                    <div className="skeleton skeleton-line" />
                                    <div className="skeleton skeleton-line short" />
                                </div>
                            ))}
                        </div>
                    )}


                    {status === 'failed' && <div className="error">Error: {error}</div>}


                    {status === 'succeeded' && (
                        <>
                            <div className="muted" style={{ marginBottom: 8 }}>
                                Showing <strong>{filtered.length}</strong> of {items.length}
                            </div>
                            <div className={styles.grid}>
                                {filtered.map(car => <CarCard key={car.id} car={car} />)}
                            </div>
                        </>
                    )}
                </main>
                <aside className={styles.cartPanel}><Cart /></aside>
            </div>
        </div>
    );
}