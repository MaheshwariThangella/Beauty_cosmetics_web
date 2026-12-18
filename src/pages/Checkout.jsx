
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {

    const navigate = useNavigate();

    // Get logged-in customer
    const loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    // Get cart products
    const cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    // Calculate product price in demo INR
    function getPrice(product) {
        return Math.round(
            product.price * 85 *
            (1 - product.discountPercentage / 100)
        );
    }

    // Calculate total
    const totalAmount = cart.reduce(
        (total, item) =>
            total + getPrice(item.product) * item.quantity,
        0
    );

    // Delivery details
    const [address, setAddress] = useState({
        name: loggedInUser?.name || "",
        mobile: loggedInUser?.mobile || "",
        house: "",
        area: "",
        city: "",
        state: "",
        pincode: ""
    });

    const [paymentMethod, setPaymentMethod] = useState("COD");


    // Handle address input
    function handleChange(e) {

        const { name, value } = e.target;

        setAddress({
            ...address,
            [name]: value
        });

    }


    // Place order
    function handlePlaceOrder(e) {

        e.preventDefault();

        if (!loggedInUser) {
            alert("Please login before placing your order.");
            navigate("/login");
            return;
        }

        if (cart.length === 0) {
            alert("Your cart is empty!");
            navigate("/products");
            return;
        }

        const newOrder = {
            orderId: "GC" + Date.now(),
            customer: loggedInUser,
            products: cart,
            address: address,
            paymentMethod: paymentMethod,
            totalAmount: totalAmount,
            orderDate: new Date().toLocaleString(),
            status: "Order Placed"
        };

        // Save order
        let orders = JSON.parse(
            localStorage.getItem("orders")
        ) || [];

        orders.push(newOrder);

        localStorage.setItem(
            "orders",
            JSON.stringify(orders)
        );

        // Clear cart after successful order
        localStorage.removeItem("cart");

        // Save latest order for confirmation page
        localStorage.setItem(
            "latestOrder",
            JSON.stringify(newOrder)
        );

        navigate("/order-confirmation");

    }


    // If cart is empty
    if (cart.length === 0) {

        return (

            <div className="container text-center py-5">

                <h3>Your cart is empty!</h3>

                <p className="text-muted">
                    Add some beauty products before checkout.
                </p>

                <button
                    className="btn text-white"
                    style={{ backgroundColor: "#b84d83" }}
                    onClick={() => navigate("/products")}
                >
                    Shop Now
                </button>

            </div>

        );

    }


    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">
                Checkout
            </h2>

            <div className="row g-4">

                {/* Delivery Details */}

                <div className="col-lg-7">

                    <div className="card shadow-sm border-0 p-4">

                        <h4 className="fw-bold mb-3">
                            Delivery Address
                        </h4>

                        <form onSubmit={handlePlaceOrder}>

                            <div className="mb-3">

                                <label className="form-label">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    value={address.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="mb-3">

                                <label className="form-label">
                                    Mobile Number
                                </label>

                                <input
                                    type="tel"
                                    name="mobile"
                                    className="form-control"
                                    value={address.mobile}
                                    onChange={handleChange}
                                    pattern="[0-9]{10}"
                                    maxLength="10"
                                    placeholder="Enter 10-digit mobile number"
                                    required
                                />

                            </div>


                            <div className="mb-3">

                                <label className="form-label">
                                    House / Flat / Building
                                </label>

                                <input
                                    type="text"
                                    name="house"
                                    className="form-control"
                                    value={address.house}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="mb-3">

                                <label className="form-label">
                                    Area / Street
                                </label>

                                <input
                                    type="text"
                                    name="area"
                                    className="form-control"
                                    value={address.area}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="row">

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        City
                                    </label>

                                    <input
                                        type="text"
                                        name="city"
                                        className="form-control"
                                        value={address.city}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        State
                                    </label>

                                    <input
                                        type="text"
                                        name="state"
                                        className="form-control"
                                        value={address.state}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>


                            <div className="mb-4">

                                <label className="form-label">
                                    PIN Code
                                </label>

                                <input
                                    type="text"
                                    name="pincode"
                                    className="form-control"
                                    value={address.pincode}
                                    onChange={handleChange}
                                    pattern="[0-9]{6}"
                                    maxLength="6"
                                    placeholder="Enter 6-digit PIN code"
                                    required
                                />

                            </div>


                            {/* Payment Method */}

                            <h4 className="fw-bold mb-3">
                                Payment Method
                            </h4>

                            <div className="form-check mb-4">

                                <input
                                    type="radio"
                                    className="form-check-input"
                                    name="payment"
                                    id="cod"
                                    value="COD"
                                    checked={paymentMethod === "COD"}
                                    onChange={(e) =>
                                        setPaymentMethod(e.target.value)
                                    }
                                />

                                <label
                                    className="form-check-label"
                                    htmlFor="cod"
                                >
                                    Cash on Delivery
                                </label>

                            </div>


                            <button
                                type="submit"
                                className="btn w-100 text-white fw-semibold"
                                style={{ backgroundColor: "#b84d83" }}
                            >
                                Place Order - ₹{totalAmount.toLocaleString("en-IN")}
                            </button>

                        </form>

                    </div>

                </div>


                {/* Order Summary */}

                <div className="col-lg-5">

                    <div className="card shadow-sm border-0 p-4">

                        <h4 className="fw-bold mb-3">
                            Order Summary
                        </h4>

                        {cart.map((item) => (

                            <div
                                className="d-flex align-items-center gap-3 mb-3"
                                key={item.product.id}
                            >

                                <img
                                    src={item.product.thumbnail}
                                    alt={item.product.title}
                                    style={{
                                        width: "75px",
                                        height: "75px",
                                        objectFit: "contain"
                                    }}
                                />

                                <div className="flex-grow-1">

                                    <h6 className="mb-1">
                                        {item.product.title}
                                    </h6>

                                    <small className="text-muted">
                                        Quantity: {item.quantity}
                                    </small>

                                </div>

                                <strong>
                                    ₹{(
                                        getPrice(item.product) * item.quantity
                                    ).toLocaleString("en-IN")}
                                </strong>

                            </div>

                        ))}

                        <hr />

                        <div className="d-flex justify-content-between mb-2">

                            <span>Subtotal</span>

                            <strong>
                                ₹{totalAmount.toLocaleString("en-IN")}
                            </strong>

                        </div>

                        <div className="d-flex justify-content-between mb-2">

                            <span>Delivery</span>

                            <span className="text-success">
                                FREE
                            </span>

                        </div>

                        <hr />

                        <div className="d-flex justify-content-between">

                            <h5 className="fw-bold">
                                Total Amount
                            </h5>

                            <h5
                                className="fw-bold"
                                style={{ color: "#b84d83" }}
                            >
                                ₹{totalAmount.toLocaleString("en-IN")}
                            </h5>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Checkout;
