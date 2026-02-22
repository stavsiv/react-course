import './Header.css';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
// import { useNavigate } from 'react-router-dom';
// import { useSearchParams } from 'react-router-dom';
import { useNavigate, useSearchParams } from "react-router-dom";

type HeaderProps = {
    cart: {
        productId: string;
        quantity: number;
        deliveryOptionId: string;
    }[];
};

export function Header({ cart }: HeaderProps) {
    const navigate = useNavigate();

    const [searchParams] = useSearchParams();
    const searchText = searchParams.get('search');

    // || '' is a shortcut. It means if searchText does not exist
    // it will use a default value of ''.
    const [search, setSearch] = useState(searchText || '');

    const updateSearchInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(event.target.value);
    };

    const searchProducts = () => {
        navigate(`/?search=${search}`);
    };

    const itemsArray = Array.isArray(cart) ? cart : [];

    let totalQuantity = 0;
    itemsArray.forEach((item: { quantity: number }) => {
        totalQuantity += item.quantity;
    });
    return (
        <>
            <div className="header">
                <div className="left-section">
                    <NavLink to="/" className="header-link">
                        <img className="logo"
                            data-testid="header-logo"
                            src="/images/logo-white.png" />
                        <img className="mobile-logo"
                            data-testid="header-mobile-logo"
                            src="/images/mobile-logo-white.png" />
                    </NavLink >
                </div>

                <div className="middle-section">
                    <input
                        className="search-bar"
                        data-testid="header-search-bar"
                        type="text"
                        placeholder="Search"
                        value={search}
                        onChange={updateSearchInput}
                    />

                    <button
                        className="search-button"
                        data-testid="header-search-button"
                        onClick={searchProducts}
                    >
                        <img src="/images/icons/search-icon.png" alt="search" />
                    </button>
                </div>

                <div className="right-section">
                    <NavLink className="orders-link header-link" to="/orders"
                        data-testid="header-orders-link">
                        <span className="orders-text">Orders</span>
                    </NavLink >

                    <NavLink className="cart-link header-link" to="/checkout"
                        data-testid="header-cart-link">
                        <img className="cart-icon" src="/images/icons/cart-icon.png" />
                        <div className="cart-quantity">{totalQuantity}</div>
                        <div className="cart-text">Cart</div>
                    </NavLink >
                </div>
            </div>
        </>

    );

}