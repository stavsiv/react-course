import "./OrdersPage.css";
import axios from "axios";
import { Header } from "../Header.jsx";
import { useEffect, useState } from "react";
import { OrdersGrid } from "./OrdersGrid.jsx";

export function OrdersPage({ cart = [], loadCart }) {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrdersData = async () => {
            const response = await axios.get("/api/orders?expand=products")
            setOrders(response.data);
        };
        fetchOrdersData();
    }, []);

    return (
        <>
            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <OrdersGrid orders={orders} loadCart={loadCart} />
            </div>
        </>
    );
}
