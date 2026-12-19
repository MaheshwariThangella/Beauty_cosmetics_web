
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function MyOrders() {

    const navigate = useNavigate();

    const loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    const [orders, setOrders] = useState(() => {

        const allOrders = JSON.parse(
            localStorage.getItem("orders")
        ) || [];

        if (!loggedInUser) {
            return [];
        }

        return allOrders
            .filter(
                (order) =>
                    order.customer?.email === loggedInUser.email
            )
            .reverse();

    });

    function getPrice(product) {

        const originalPrice = product.price * 85;

        return Math.round(
            originalPrice *
            (1 - product.discountPercentage / 100)
        );

    }

    // CANCEL ORDER FUNCTION
    function cancelOrder(orderId) {

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) {
            return;
        }

        // Get all orders from Local Storage
        const allOrders = JSON.parse(
            localStorage.getItem("orders")
        ) || [];

        // Update the selected order
        const updatedOrders = allOrders.map((order) => {

            if (order.orderId === orderId) {

                return {
                    ...order,

                    status: "Cancelled",

                    cancellationDetails: {
                        isCancelled: true,
                        cancelledAt: new Date().toISOString(),
                        reason: "Cancelled by customer"
                    }
                };

            }

            return order;

        });

        // Save updated orders in Local Storage
        localStorage.setItem(
            "orders",
            JSON.stringify(updatedOrders)
        );

        // Update the screen immediately
        setOrders(
            updatedOrders
                .filter(
                    (order) =>
                        order.customer?.email === loggedInUser.email
                )
                .reverse()
        );

        alert("Your order has been cancelled successfully!");

    }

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

            {orders.map((order) => {

                const status = String(order.status || "").toLowerCase();

                const canCancel = ![
                    "cancelled",
                    "delivered",
                    "shipped"
                ].includes(status);

                return (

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

                                        <span
                                            className={`badge ${
                                                status === "cancelled"
                                                    ? "bg-danger"
                                                    : status === "delivered"
                                                    ? "bg-success"
                                                    : "bg-warning text-dark"
                                            }`}
                                        >
                                            {order.status}
                                        </span>

                                    </p>

                                </div>

                            </div>

                        </div>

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

                            <p className="text-muted mb-3">
                                Mobile: {order.address.mobile}
                            </p>

                            {/* CANCELLATION DETAILS */}

                            {order.cancellationDetails?.isCancelled && (

                                <div className="alert alert-danger mt-3">

                                    <h6 className="fw-bold">
                                        <i className="fa-solid fa-circle-xmark me-2"></i>
                                        Order Cancellation Details
                                    </h6>

                                    <p className="mb-1">
                                        <strong>Status:</strong> Cancelled
                                    </p>

                                    <p className="mb-1">
                                        <strong>Reason:</strong>{" "}
                                        {order.cancellationDetails.reason}
                                    </p>

                                    <p className="mb-0">
                                        <strong>Cancelled At:</strong>{" "}
                                        {new Date(
                                            order.cancellationDetails.cancelledAt
                                        ).toLocaleString("en-IN")}
                                    </p>

                                </div>

                            )}

                            {/* CANCEL ORDER BUTTON */}

                            {canCancel ? (

                                <button
                                    className="btn btn-outline-danger mt-2"
                                    onClick={() => cancelOrder(order.orderId)}
                                >
                                    <i className="fa-solid fa-xmark me-2"></i>
                                    Cancel Order
                                </button>

                            ) : status === "cancelled" ? (

                                <p className="text-danger fw-semibold mb-0">
                                    This order has been cancelled.
                                </p>

                            ) : null}

                        </div>

                    </div>

                );

            })}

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
