
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {

    const navigate = useNavigate();

    // Get cart products from localStorage
    const [cart, setCart] = useState(() =>
        JSON.parse(localStorage.getItem("cart")) || []
    );

    // Convert product price into demo INR price
    function getPrice(product) {

        const originalPrice = product.price * 85;

        const discountedPrice =
            originalPrice *
            (1 - product.discountPercentage / 100);

        return Math.round(discountedPrice);

    }

    // Update cart in state and localStorage
    function updateCart(updatedCart) {

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

    }

    // Increase product quantity
    function increaseQuantity(productId) {

        const updatedCart = cart.map((item) => {

            if (item.product.id === productId) {

                return {
                    ...item,
                    quantity: item.quantity + 1
                };

            }

            return item;

        });

        updateCart(updatedCart);

    }

    // Decrease product quantity
    function decreaseQuantity(productId) {

        const updatedCart = cart
            .map((item) => {

                if (item.product.id === productId) {

                    return {
                        ...item,
                        quantity: item.quantity - 1
                    };

                }

                return item;

            })
            .filter((item) => item.quantity > 0);

        updateCart(updatedCart);

    }

    // Remove product from cart
    function removeProduct(productId) {

        const updatedCart = cart.filter(
            (item) => item.product.id !== productId
        );

        updateCart(updatedCart);

    }

    // Calculate subtotal
    const subtotal = cart.reduce(
        (total, item) =>
            total + getPrice(item.product) * item.quantity,
        0
    );

    const deliveryCharge = subtotal === 0 ? 0 : 0;

    const totalAmount = subtotal + deliveryCharge;

    // Empty cart
    if (cart.length === 0) {

        return (

            <div className="container text-center py-5">

                <i
                    className="fa-solid fa-cart-shopping mb-3"
                    style={{
                        fontSize: "65px",
                        color: "#b84d83"
                    }}
                ></i>

                <h2 className="fw-bold">
                    Your Cart is Empty!
                </h2>

                <p className="text-muted">
                    You haven't added any beauty products yet.
                </p>

                <button
                    className="btn text-white mt-3"
                    style={{ backgroundColor: "#b84d83" }}
                    onClick={() => navigate("/products")}
                >
                    Continue Shopping
                </button>

            </div>

        );

    }

    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-2">
                My Shopping Cart
            </h2>

            <p className="text-muted mb-4">
                You have {cart.reduce(
                    (total, item) => total + item.quantity,
                    0
                )} items in your cart.
            </p>

            <div className="row g-4">

                {/* Cart Products */}

                <div className="col-lg-8">

                    {cart.map((item) => (

                        <div
                            className="card border-0 shadow-sm mb-3"
                            key={item.product.id}
                        >

                            <div className="card-body">

                                <div className="row align-items-center">

                                    {/* Product Image */}

                                    <div className="col-4 col-md-3">

                                        <img
                                            src={item.product.thumbnail}
                                            alt={item.product.title}
                                            className="img-fluid"
                                            style={{
                                                height: "120px",
                                                width: "100%",
                                                objectFit: "contain"
                                            }}
                                        />

                                    </div>

                                    {/* Product Information */}

                                    <div className="col-8 col-md-5">

                                        <small className="text-muted">
                                            {item.product.brand || "GlamCart Beauty"}
                                        </small>

                                        <h6 className="fw-bold mt-1">
                                            {item.product.title}
                                        </h6>

                                        <p className="fw-bold mb-2">
                                            ₹{getPrice(item.product).toLocaleString("en-IN")}
                                        </p>

                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() =>
                                                removeProduct(item.product.id)
                                            }
                                        >
                                            <i className="fa-solid fa-trash me-1"></i>
                                            Remove
                                        </button>

                                    </div>

                                    {/* Quantity Controls */}

                                    <div className="col-12 col-md-4 mt-3 mt-md-0">

                                        <div className="d-flex align-items-center justify-content-md-end gap-2">

                                            <button
                                                className="btn btn-outline-secondary btn-sm"
                                                onClick={() =>
                                                    decreaseQuantity(item.product.id)
                                                }
                                                aria-label="Decrease quantity"
                                            >
                                                <i className="fa-solid fa-minus"></i>
                                            </button>

                                            <span className="fw-bold px-2">
                                                {item.quantity}
                                            </span>

                                            <button
                                                className="btn btn-outline-secondary btn-sm"
                                                onClick={() =>
                                                    increaseQuantity(item.product.id)
                                                }
                                                aria-label="Increase quantity"
                                            >
                                                <i className="fa-solid fa-plus"></i>
                                            </button>

                                        </div>

                                        <p className="fw-bold text-md-end mt-3 mb-0">
                                            ₹{(
                                                getPrice(item.product) *
                                                item.quantity
                                            ).toLocaleString("en-IN")}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                    <button
                        className="btn btn-outline-dark mt-2"
                        onClick={() => navigate("/products")}
                    >
                        <i className="fa-solid fa-arrow-left me-2"></i>
                        Continue Shopping
                    </button>

                </div>

                {/* Order Summary */}

                <div className="col-lg-4">

                    <div className="card border-0 shadow-sm p-4">

                        <h4 className="fw-bold mb-4">
                            Order Summary
                        </h4>

                        <div className="d-flex justify-content-between mb-3">

                            <span>Subtotal</span>

                            <strong>
                                ₹{subtotal.toLocaleString("en-IN")}
                            </strong>

                        </div>

                        <div className="d-flex justify-content-between mb-3">

                            <span>Delivery Charges</span>

                            <span className="text-success">
                                FREE
                            </span>

                        </div>

                        <hr />

                        <div className="d-flex justify-content-between mb-4">

                            <h5 className="fw-bold">
                                Total
                            </h5>

                            <h5
                                className="fw-bold"
                                style={{ color: "#b84d83" }}
                            >
                                ₹{totalAmount.toLocaleString("en-IN")}
                            </h5>

                        </div>

                        <button
                            className="btn text-white w-100 fw-semibold"
                            style={{ backgroundColor: "#b84d83" }}
                            onClick={() => navigate("/checkout")}
                        >
                            Proceed to Checkout
                            <i className="fa-solid fa-arrow-right ms-2"></i>
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Cart;