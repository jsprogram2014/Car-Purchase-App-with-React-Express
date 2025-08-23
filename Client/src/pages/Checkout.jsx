import { Link } from 'react-router-dom';
import styles from './Checkout.module.css';


export default function Checkout() {
    return (
        <div className={styles.wrap}>
            <div className={styles.card}>
                <div className={styles.icon}>✓</div>
                <h1 className={styles.title}>Purchase completed</h1>
                <p className={styles.subtitle}>Thank you! Your order is confirmed.</p>
                <div className={styles.actions}>
                    <Link to="/" className="btn btn-primary">Back to Home</Link>
                </div>
            </div>
        </div>
    );
}