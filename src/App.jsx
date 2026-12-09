import React, { useState } from "react";
import Category from "./Category";
import { Routes, Route } from "react-router-dom";
import Cart from "./Cart";
import Layout from "./Layout";
import Home from "./Home";
import Register from "./Register";
import Login from "./Login";

const App = () => {
    const [cart, setCart] = useState([]);

    // افزودن محصول به سبد خرید
function addToCart(product) {
    setCart((prevCart) => {
        const exist = prevCart.find(
            (item) => item.id === product.id
        );

        if (exist) {
            return prevCart.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        }
        return [
            ...prevCart,
            {
                ...product,
                quantity: 1,
            },
        ];
    });
}

    return (
            <Routes>
                <Route path="/" element={<Layout cartCount={cart.length}/>}>
                    <Route index element={<Home onAdd={addToCart} />} />
                    <Route
                        path="category/:categoryId"
                        element={<Category onAdd={addToCart} />}
                    />
                </Route>
                   <Route path="cart" element={<Cart cart={cart} />} />
                   <Route path="register" element={<Register />} />
                    <Route path="Login" element={<Login />} />
            </Routes>
    );
};

export default App;
