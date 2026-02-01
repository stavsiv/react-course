import './CheckoutHeader.css';
import './CheckoutPage.css';
import { CheckoutHeader } from './CheckoutHeader.jsx';
import { FormatMoney } from '../../utils/money.js';

export function CheckoutPage({ cart = [] }) {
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
                                    Delivery date: Tuesday, June 21
                                </div>

                                <div className="cart-item-details-grid">
                                    <img
                                        className="product-image"
                                        src={cartItem.product.image}
                                    />

                                    <div className="cart-item-details">
                                        <div className="product-name">
                                            {cartItem.product.name}
                                        </div>
                                        <div className="product-price">{FormatMoney(cartItem.product.priceCents)}</div>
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

                                        <div className="delivery-option">
                                            <input
                                                type="radio"
                                                defaultChecked
                                                className="delivery-option-input"
                                                name={`delivery-option-${cartItem.productId}`}
                                            />
                                            <div>
                                                <div className="delivery-option-date">Tuesday, June 21</div>
                                                <div className="delivery-option-price">FREE Shipping</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="payment-summary">
                        <div className="payment-summary-title">Payment Summary</div>

                        <div className="payment-summary-row">
                            <div>Items (3):</div>
                            <div className="payment-summary-money">$42.75</div>
                        </div>

                        <button className="place-order-button button-primary">
                            Place your order
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
