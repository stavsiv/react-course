import axios from "axios";
import { useEffect, useState } from "react";
import { CheckoutHeader } from "./CheckoutHeader.jsx";
import { OrderSummery } from "./OrderSummery.jsx";
import { PaymentSummery } from "./PaymentSummery.jsx";
import "./CheckoutHeader.css";
import "./CheckoutPage.css";

export function CheckoutPage({ cart = [], loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummery, setPaymentSummery] = useState(null);

    useEffect(() => {
        const fetchCheckOutData = async () => {
            let response = await axios.get("/api/delivery-options?expand=estimatedDeliveryTime");
            setDeliveryOptions(Array.isArray(response.data) ? response.data : []);

        };

        fetchCheckOutData();
    }, []);

    useEffect(() => {
        const fetchPaymentSummeryData = async () => {

            const response = await axios.get("/api/payment-summary");
            setPaymentSummery(response.data);
        };

        fetchPaymentSummeryData();
    }, [cart]);

    return (
        <>
            <CheckoutHeader cart={cart} />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummery cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />

                    <PaymentSummery paymentSummery={paymentSummery} loadCart={loadCart} />
                </div>
            </div>
        </>
    );
}
