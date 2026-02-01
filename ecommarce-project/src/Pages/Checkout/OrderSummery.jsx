import { formatMoney } from "../../utils/money.js";
import dayjs from "dayjs";
import { DeliveryOptions } from "./DeliveryOptions.jsx";

export function OrderSummery({ cart = [], deliveryOptions = [] }) {
    return (
        <div className="order-summary">
            {cart.map((cartItem) => {
                const selected = deliveryOptions.find(
                    (opt) => opt.id === cartItem.deliveryOptionId
                );

                const deliveryDateText = selected
                    ? dayjs(selected.estimatedDeliveryTimeMs).format("dddd, MMMM D")
                    : "";

                return (
                    <div key={cartItem.productId} className="cart-item-container">
                        <div className="delivery-date">
                            Delivery date: {deliveryDateText}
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
                                        Quantity:{" "}
                                        <span className="quantity-label">{cartItem.quantity}</span>
                                    </span>
                                    <span className="update-quantity-link link-primary">Update</span>
                                    <span className="delete-quantity-link link-primary">Delete</span>
                                </div>
                            </div>

                            <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
