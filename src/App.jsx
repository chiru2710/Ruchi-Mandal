import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState } from "react"

import Home from "./pages/Home"
import Login from "./pages/login"
import Register from "./pages/Register"
import Cart from "./pages/Cart"

export default function App() {

  const [cart, setCart] = useState([])

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home cart={cart} setCart={setCart} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />

      </Routes>
    </BrowserRouter>
  )
}
