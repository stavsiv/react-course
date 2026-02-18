import axios from 'axios';
import { HomePage } from './Pages/Home/HomePage'
import { useEffect, useState } from 'react';
import { CheckoutPage } from './Pages/Checkout/CheckoutPage';
import { OrdersPage } from './Pages/Orders/OrdersPage';
import { TrackingPage } from './Pages/TrackingPage';
import { NotFoundPage } from './Pages/NotFoundPage';
import { Routes, Route } from 'react-router';
import './App.css'

function App() {
  const [cart, setCart] = useState([]);

  const loadCart = async () => { //reuse code to reloade function and share between components
    const response = await axios.get('/api/cart-items?expand=product')
    setCart(response.data);
  };

  useEffect(() => {
    loadCart();
  }, []);
  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} loadCart={loadCart} />} />
      <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart} />} />
      <Route path="*" element={<NotFoundPage cart={cart} />} />
      {/* <Route path="/" element={<HomePage />}></Route>
      <Route path="checkout" element={<div>Test checkout page</div>} ></Route> */}
    </Routes>
  )
}

export default App
