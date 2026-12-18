
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function MyOrders() {

    const navigate = useNavigate();

    // Get logged-in customer
    const loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    // Get all orders
    const [orders] = useState(() => {

        const allOrders = JSON.parse(
            localStorage.getItem("orders")
        ) || [];

        if (!loggedInUser) {
            return [];
        }

        // Show only this customer's orders
        return allOrders
            .filter(
                (order) =>
                    order.customer?.email === loggedInUser.email
            )
            .reverse();

    });

    // Convert product price into demo INR
    function getPrice(product) {

        const originalPrice = product.price * 85;

        return Math.round(
            originalPrice *
            (1 - product.discountPercentage / 100)
        );

    }

    // If customer is not logged in
    if (!loggedInUser) {

        return (

            <div className="container text-center py-5">

                <i
                    className="fa-solid fa-user-lock mb-3"
                    style={{
                        fontSize: "60px",
                        color: "#b84d83"
                    }}
                ></i>

                <h3 className="fw-bold">
                    Please Login First
                </h3>

                <p className="text-muted">
                    Login to view your orders.
                </p>

                <button
                    className="btn text-white"
                    style={{ backgroundColor: "#b84d83" }}
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>

            </div>

        );

    }

    // If no orders
    if (orders.length === 0) {

        return (

            <div className="container text-center py-5">

                <i
                    className="fa-solid fa-box-open mb-3"
                    style={{
                        fontSize: "65px",
                        color: "#b84d83"
                    }}
                ></i>

                <h2 className="fw-bold">
                    No Orders Yet!
                </h2>

                <p className="text-muted">
                    You haven't placed any orders yet.
                    Start shopping with GlamCart!
                </p>

                <button
                    className="btn text-white mt-3"
                    style={{ backgroundColor: "#b84d83" }}
                    onClick={() => navigate("/products")}
                >
                    Start Shopping
                </button>

            </div>

        );

    }

    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-2">
                My Orders
            </h2>

            <p className="text-muted mb-4">
                Welcome, {loggedInUser.name}! Here are your orders.
            </p>

            {orders.map((order) => (

                <div
                    className="card border-0 shadow-sm mb-4"
                    key={order.orderId}
                >

                    <div className="card-header bg-white p-3">

                        <div className="row g-3">

                            <div className="col-6 col-md-3">

                                <small className="text-muted">
                                    ORDER ID
                                </small>

                                <p className="fw-semibold mb-0">
                                    {order.orderId}
                                </p>

                            </div>

                            <div className="col-6 col-md-3">

                                <small className="text-muted">
                                    ORDER DATE
                                </small>

                                <p className="fw-semibold mb-0">
                                    {order.orderDate}
                                </p>

                            </div>

                            <div className="col-6 col-md-3">

                                <small className="text-muted">
                                    TOTAL AMOUNT
                                </small>

                                <p className="fw-semibold mb-0">
                                    ₹{order.totalAmount.toLocaleString("en-IN")}
                                </p>

                            </div>

                            <div className="col-6 col-md-3">

                                <small className="text-muted">
                                    ORDER STATUS
                                </small>

                                <p className="mb-0">
                                    <span className="badge bg-success">
                                        {order.status}
                                    </span>
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Ordered Products */}

                    <div className="card-body p-3">

                        {order.products.map((item) => (

                            <div
                                className="d-flex align-items-center gap-3 mb-3"
                                key={item.product.id}
                            >

                                <img
                                    src={item.product.thumbnail}
                                    alt={item.product.title}
                                    style={{
                                        width: "85px",
                                        height: "85px",
                                        objectFit: "contain"
                                    }}
                                />

                                <div className="flex-grow-1">

                                    <h6 className="fw-semibold mb-1">
                                        {item.product.title}
                                    </h6>

                                    <small className="text-muted">
                                        Quantity: {item.quantity}
                                    </small>

                                    <p className="fw-bold mb-0 mt-1">
                                        ₹{(
                                            getPrice(item.product) *
                                            item.quantity
                                        ).toLocaleString("en-IN")}
                                    </p>

                                </div>

                            </div>

                        ))}

                        <hr />

                        {/* Delivery Address */}

                        <h6 className="fw-bold">
                            Delivery Address
                        </h6>

                        <p className="text-muted mb-1">
                            {order.address.name}
                        </p>

                        <p className="text-muted mb-1">
                            {order.address.house}, {order.address.area},
                            {" "}{order.address.city},
                            {" "}{order.address.state}
                            {" - "}{order.address.pincode}
                        </p>

                        <p className="text-muted mb-0">
                            Mobile: {order.address.mobile}
                        </p>

                    </div>

                </div>

            ))}

            <button
                className="btn text-white"
                style={{ backgroundColor: "#b84d83" }}
                onClick={() => navigate("/products")}
            >
                <i className="fa-solid fa-bag-shopping me-2"></i>
                Continue Shopping
            </button>

        </div>

    );

}

export default MyOrders;