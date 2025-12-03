import { HomePage } from './Pages/HomePage'
import { CheckoutPage } from './Pages/Checkout/CheckoutPage';
import { OrdersPage } from './Pages/OrdersPage';
import { TrackingPage } from './Pages/TrackingPage';
import { NotFoundPage } from './Pages/NotFoundPage';

import { Routes, Route } from 'react-router';
import './App.css'

function App() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="orders" element={<OrdersPage />} />
      <Route path="tracking" element={<TrackingPage />} />
      <Route path="*" element={<NotFoundPage />} />
      {/* <Route path="/" element={<HomePage />}></Route>
      <Route path="checkout" element={<div>Test checkout page</div>} ></Route> */}
    </Routes>
  )
}

export default App
