import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Components/Home"
import Product from "./Components/Product"
import "./Components/Styles.css"
import Login from "./Components/Login"
import Cart from "./Components/Cart"
import Products1 from "./Components/Products1"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products1 />} />
        <Route path="login" element={<Login />} />
        <Route path="cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
