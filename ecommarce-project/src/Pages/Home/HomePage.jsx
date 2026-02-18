import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../Header.jsx';
import { ProductsGrid } from './ProductsGrid.jsx';
//import { products } from '../../data/products.js';
import './HomePage.css';

export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get('/api/products')
            setProducts(response.data);
        };
        getHomeData();
    }, []);

    return (
        <>
            <Header cart={cart} />
            <title>Ecommerce Project</title>
            <link rel="icon" type="image/png" href="/images/icons/home-favicon.png" />
            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart} />
            </div >
        </>
    )
}