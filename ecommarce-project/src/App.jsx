import { HomePage } from './Pages/HomePage'
import { CheckoutPage } from './Pages/CheckoutPage';
import { Routes, Route } from 'react-router';
import './App.css'

function App() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      {/* <Route path="/" element={<HomePage />}></Route>
      <Route path="checkout" element={<div>Test checkout page</div>} ></Route> */}
    </Routes>
  )
}

export default App
