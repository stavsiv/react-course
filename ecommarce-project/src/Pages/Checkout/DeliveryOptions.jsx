import dayjs from "dayjs";
import { formatMoney } from "../../utils/money.js";

export function DeliveryOptions({ deliveryOptions = [], cartItem }) {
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
