import { formatMoney } from "../../utils/money.js";
import { useState } from "react";
import axios from "axios";

export function CartItemDetails({ cartItem = {}, loadCart }) {
    const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);
    const [quantity, setQuantity] = useState(cartItem.quantity ?? 1);

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        await loadCart();
    };

    const updateQuantityInput = (event) => {
        setQuantity(event.target.value);
    };

    const handleQuantityKeyDown = async (event) => {
        if (event.key === "Enter") {
            //Save
            if (!isUpdatingQuantity) return;

            await axios.put(`/api/cart-items/${cartItem.productId}`, {
                quantity: Number(quantity),
            });
            await loadCart();
            setIsUpdatingQuantity(false);
        }

        if (event.key === "Escape") {
            setQuantity(cartItem.quantity);
            setIsUpdatingQuantity(false);
        }
    };

    const handleUpdateClick = async () => {
        if (isUpdatingQuantity) {
            await axios.put(`/api/cart-items/${cartItem.productId}`, {
                quantity: Number(quantity),
            });
            await loadCart();
            setIsUpdatingQuantity(false);
        } else {
            setIsUpdatingQuantity(true);
        }
    };

    return (
        <>
            <div className="cart-item-details-grid">
                <img
                    className="product-image"
                    src={cartItem?.product?.image}
                    alt={cartItem?.product?.name}
                    data-testid="cart-item-image"
                />
            </div>

            <div className="cart-item-details">
                <div className="product-name" data-testid="cart-item-name">{cartItem?.product?.name}</div>

                <div className="product-price" data-testid="cart-item-price">
                    {formatMoney(cartItem?.product?.priceCents ?? 0)}
                </div>

                <div className="product-quantity" data-testid="cart-item-quantity">
                    <span>
                        Quantity:{" "}
                        {isUpdatingQuantity ? (
                            <input
                                type="number"
                                className="quantity-input"
                                value={quantity}
                                onKeyDown={handleQuantityKeyDown}
                                onChange={updateQuantityInput}
                                min="1"
                            />
                        ) : (
                            <span className="quantity-label">{cartItem.quantity}</span>
                        )}
                    </span>

                    <span className="update-quantity-link link-primary" onClick={handleUpdateClick}>
                        {isUpdatingQuantity ? "Save" : "Update"}
                    </span>

                    <span className="delete-quantity-link link-primary" data-testid="cart-item-delete-quantity-link" onClick={deleteCartItem}>
                        Delete
                    </span>
                </div>
            </div >
        </>
    );
}
