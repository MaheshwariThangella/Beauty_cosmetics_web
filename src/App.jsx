
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Products from "./pages/Products";
import PageNotFound from "./pages/PageNotFound";
import Checkout from "./pages/Checkout";
import NavBar from "./component/NavBar";
import OrderConfirmation from "./pages/OrderConfirmation";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import MyOrders from "./pages/MyOrders";
import Footer from "./component/Footer";
import ProductDetails from "./pages/ProductDetails";

function App() {
    return (
        <BrowserRouter>

            <NavBar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                <Route path="/products" element={<Products />} />

                <Route path="/products/:category" element={<Products />} />

                <Route path="/checkout" element={<Checkout />} />

                <Route path="/cart" element={<Cart />} />

                <Route
                    path="/order-confirmation"
                    element={<OrderConfirmation />}
                />

                <Route path="/wishlist" element={<Wishlist />} />

                <Route path="/my-orders" element={<MyOrders />} />

                <Route path="*" element={<PageNotFound />} />
                <Route
    path="/product/:id"
    element={<ProductDetails />}
/>

            </Routes>

            {/* Footer outside Routes */}
            <Footer />


        </BrowserRouter>
    );
}

export default App;
