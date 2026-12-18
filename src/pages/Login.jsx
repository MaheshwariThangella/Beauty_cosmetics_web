
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    // Update input values
    function handleChange(e) {

        const { name, value } = e.target;

        setLoginData({
            ...loginData,
            [name]: value
        });

    }

    // Add product to cart
    function addProductToCart(product) {

        let cart = JSON.parse(
            localStorage.getItem("cart")
        ) || [];

        const existingProduct = cart.find(
            (item) => item.product.id === product.id
        );

        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({
                product: product,
                quantity: 1
            });

        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    }

    // Login form submission
    function handleLogin(e) {

        e.preventDefault();

        setError("");

        // Get registered users
        const users = JSON.parse(
            localStorage.getItem("users")
        ) || [];

        // Check email and password
        const validUser = users.find(
            (user) =>
                user.email === loginData.email.trim() &&
                user.password === loginData.password
        );

        if (!validUser) {

            setError("Invalid email or password. Please try again.");
            return;

        }

        // Save logged-in customer details
        const loggedInUser = {
            name: validUser.name,
            email: validUser.email,
            mobile: validUser.mobile
        };

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(loggedInUser)
        );

        // Refresh Navbar after successful login
        window.dispatchEvent(new Event("authChanged"));

        // Get pending shopping action
        const pendingAction = JSON.parse(
            localStorage.getItem("pendingAction")
        );

        if (pendingAction) {

            // Add selected product to cart
            if (
                pendingAction.type === "cart" ||
                pendingAction.type === "buyNow"
            ) {

                addProductToCart(pendingAction.product);

            }

            // Add selected product to wishlist
            if (pendingAction.type === "wishlist") {

                let wishlist = JSON.parse(
                    localStorage.getItem("wishlist")
                ) || [];

                const exists = wishlist.some(
                    (item) => item.id === pendingAction.product.id
                );

                if (!exists) {

                    wishlist.push(pendingAction.product);

                }

                localStorage.setItem(
                    "wishlist",
                    JSON.stringify(wishlist)
                );

            }

            // Remove pending action after processing
            localStorage.removeItem("pendingAction");

            // Continue customer's selected action
            if (pendingAction.type === "buyNow") {

                navigate("/checkout");

            } else if (pendingAction.type === "cart") {

                navigate("/cart");

            } else if (pendingAction.type === "wishlist") {

                navigate("/wishlist");

            } else {

                navigate("/");

            }

        } else {

            // Normal login
            navigate("/");

        }

    }

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-6 col-lg-5">

                    <div className="card shadow border-0 p-4">

                        <div className="text-center mb-4">

                            <h2
                                className="fw-bold"
                                style={{ color: "#b84d83" }}
                            >
                                Welcome Back!
                            </h2>

                            <p className="text-muted">
                                Login to your GlamCart account
                            </p>

                        </div>

                        {/* Error Message */}

                        {error && (

                            <div className="alert alert-danger">
                                {error}
                            </div>

                        )}

                        {/* Login Form */}

                        <form onSubmit={handleLogin}>

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={loginData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    placeholder="Enter your password"
                                    value={loginData.password}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn w-100 text-white fw-semibold"
                                style={{ backgroundColor: "#b84d83" }}
                            >
                                Login
                            </button>

                        </form>

                        <div className="text-center mt-4">

                            <p className="mb-0">
                                Don't have an account?{" "}

                                <Link
                                    to="/register"
                                    className="text-decoration-none fw-semibold"
                                    style={{ color: "#b84d83" }}
                                >
                                    Register
                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;