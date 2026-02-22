import dayjs from "dayjs";
import axios from "axios";
import { formatMoney } from "../../utils/money.js";
import { DeliveryDate } from "./DeliveryDate.jsx";

export function DeliveryOptions({ deliveryOptions = [], cartItem, loadCart }) {
    const safeOptions = Array.isArray(deliveryOptions) ? deliveryOptions : [];

    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>

            {safeOptions.map((option) => {
                const isChecked = option.id === cartItem.deliveryOptionId;

                const priceText =
                    option.priceCents > 0
                        ? `${formatMoney(option.priceCents)} - Shipping`
                        : "FREE Shipping";
                const updateDeliveryOption = async () => {
                    await axios.put(`/api/cart-items/${cartItem.productId}`, {
                        deliveryOptionId: option.id
                    });
                    await loadCart();
                };
                return (
                    <div key={option.id} className="delivery-option"
                        onClick={updateDeliveryOption}
                        data-testid="delivery-option">

                        <input
                            type="radio"
                            className="delivery-option-input"
                            name={`delivery-option-${cartItem.productId}`}
                            data-testid="delivery-option-input"
                            defaultChecked={isChecked}
                        />

                        <div>
                            <div className="delivery-option-date">
                                {dayjs(option.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
                            </div>
                            <div className="delivery-option-price">{priceText}</div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
