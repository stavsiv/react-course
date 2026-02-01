import axios from "axios";
import { useEffect, useState } from "react";
import { CheckoutHeader } from "./CheckoutHeader.jsx";
import { OrderSummery } from "./OrderSummery.jsx";
import { PaymentSummery } from "./PaymentSummery.jsx";
import "./CheckoutHeader.css";
import "./CheckoutPage.css";

export function CheckoutPage({ cart = [] }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummery, setPaymentSummery] = useState(null);

    useEffect(() => {
        axios
            .get("/api/delivery-options?expand=estimatedDeliveryTime")
            .then((response) => setDeliveryOptions(response.data));

        axios.get("/api/payment-summary").then((response) => {
            setPaymentSummery(response.data);
        });
    }, []);

    return (
        <>
            <CheckoutHeader />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummery cart={cart} deliveryOptions={deliveryOptions} />

                    <PaymentSummery paymentSummery={paymentSummery} />
                </div>
            </div>
        </>
    );
}
