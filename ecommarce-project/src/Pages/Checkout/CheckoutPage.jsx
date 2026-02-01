import axios from 'axios';
import { useEffect, useState } from 'react';
import './CheckoutHeader.css';
import './CheckoutPage.css';
import { CheckoutHeader } from './CheckoutHeader.jsx';
import { formatMoney } from '../../utils/money.js';
import dayjs from 'dayjs';

export function CheckoutPage({ cart = [] }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummery, setPaymentSummery] = useState(null);

    useEffect(() => {
        axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            .then((response) => {
                setDeliveryOptions(response.data);
            });

        axios.get('/api/payment-summary')
            .then((response) => {
                setPaymentSummery(response.data);
            });
    }, []);

    return (
        <>
            <CheckoutHeader />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <div className="order-summary">
                        {cart.map((cartItem) => (
                            <div key={cartItem.productId} className="cart-item-container">
                                <div className="delivery-date">
                                    Delivery date:{' '}
                                    {deliveryOptions.length > 0 &&
                                        (() => {
                                            const selected = deliveryOptions.find(
                                                (opt) => opt.id === cartItem.deliveryOptionId
                                            );
                                            return selected
                                                ? dayjs(selected.estimatedDeliveryTimeMs).format('dddd, MMMM D')
                                                : '';
                                        })()}
                                </div>

                                <div className="cart-item-details-grid">
                                    <img
                                        className="product-image"
                                        src={cartItem.product.image}
                                        alt={cartItem.product.name}
                                    />

                                    <div className="cart-item-details">
                                        <div className="product-name">{cartItem.product.name}</div>

                                        <div className="product-price">
                                            {formatMoney(cartItem.product.priceCents)}
                                        </div>

                                        <div className="product-quantity">
                                            <span>
                                                Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                                            </span>
                                            <span className="update-quantity-link link-primary">Update</span>
                                            <span className="delete-quantity-link link-primary">Delete</span>
                                        </div>
                                    </div>

                                    <div className="delivery-options">
                                        <div className="delivery-options-title">
                                            Choose a delivery option:
                                        </div>

                                        {deliveryOptions.map((option) => {
                                            const isChecked = option.id === cartItem.deliveryOptionId;

                                            const priceText =
                                                option.priceCents > 0
                                                    ? `${formatMoney(option.priceCents)} - Shipping`
                                                    : 'FREE Shipping';

                                            return (
                                                <div key={option.id} className="delivery-option">
                                                    <input
                                                        type="radio"
                                                        className="delivery-option-input"
                                                        name={`delivery-option-${cartItem.productId}`}
                                                        defaultChecked={isChecked}
                                                    />

                                                    <div>
                                                        <div className="delivery-option-date">
                                                            {dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                                                        </div>
                                                        <div className="delivery-option-price">{priceText}</div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="payment-summary">
                        <div className="payment-summary-title">
                            Payment Summary
                        </div>
                        {paymentSummery && (
                            <>
                                <div className="payment-summary-row">
                                    <div>Items ({paymentSummery.totalItems}):</div>
                                    <div className="payment-summary-money">{formatMoney(paymentSummery.productCostCents)}</div>
                                </div>

                                <div className="payment-summary-row">
                                    <div>Shipping &amp; handling:</div>
                                    <div className="payment-summary-money">{formatMoney(paymentSummery.shippingCostCents)}</div>
                                </div>

                                <div className="payment-summary-row subtotal-row">
                                    <div>Total before tax:</div>
                                    <div className="payment-summary-money">{formatMoney(paymentSummery.totalCostBeforeTaxCents
                                    )}</div>
                                </div>

                                <div className="payment-summary-row">
                                    <div>Estimated tax (10%):</div>
                                    <div className="payment-summary-money">{formatMoney(paymentSummery.taxCents)}</div>
                                </div>

                                <div className="payment-summary-row total-row">
                                    <div>Order total:</div>
                                    <div className="payment-summary-money">{formatMoney(paymentSummery.totalCostCents)}</div>
                                </div>

                                <button className="place-order-button button-primary">
                                    Place your order
                                </button>
                            </>
                        )}

                    </div>
                </div>
            </div>
        </>
    );
}
