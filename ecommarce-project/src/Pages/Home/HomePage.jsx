import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../Header.jsx';
import { ProductsGrid } from './ProductsGrid.jsx';
import { useSearchParams } from 'react-router-dom';
import './HomePage.css';

export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([]);
    const [searchParams] = useSearchParams();
    const search = searchParams.get('search');

    useEffect(() => {
        const getHomeData = async () => {
            const urlPath = search ? `/api/products?search=${search}` : '/api/products';
            const response = await axios.get(urlPath);
            setProducts(response.data);
        };
        getHomeData();
    }, [search]);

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