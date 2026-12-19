
import { useNavigate } from "react-router-dom";

function OrderConfirmation() {

    const navigate = useNavigate();

    // Get latest placed order
    const order = JSON.parse(
        localStorage.getItem("latestOrder")
    );

    // If no order is available
    if (!order) {

        return (

            <div className="container text-center py-5">

                <h3>No order details found!</h3>

                <p className="text-muted">
                    Please place an order first.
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

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <div className="card shadow-sm border-0 p-4 p-md-5">

                        {/* Success Message */}

                        <div className="text-center mb-4">

                            <div
                                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    backgroundColor: "#e8f7ed"
                                }}
                            >

                                <i
                                    className="fa-solid fa-check text-success"
                                    style={{ fontSize: "35px" }}
                                ></i>

                            </div>

                            <h2 className="fw-bold text-success">
                                Order Placed Successfully!
                            </h2>

                            <p className="text-muted">
                                Thank you for shopping with GlamCart.
                                Your beauty products are on their way!
                            </p>

                        </div>

                        <hr />

                        {/* Order Details */}

                        <h5 className="fw-bold mb-3">
                            Order Details
                        </h5>

                        <div className="d-flex justify-content-between mb-2">

                            <span className="text-muted">
                                Order ID
                            </span>

                            <strong>
                                {order.orderId}
                            </strong>

                        </div>

                        <div className="d-flex justify-content-between mb-2">

                            <span className="text-muted">
                                Order Date
                            </span>

                            <strong>
                                {order.orderDate}
                            </strong>

                        </div>

                        <div className="d-flex justify-content-between mb-2">

                            <span className="text-muted">
                                Order Status
                            </span>

                            <span className="badge bg-success">
                                {order.status}
                            </span>

                        </div>

                        <div className="d-flex justify-content-between mb-3">

                            <span className="text-muted">
                                Payment Method
                            </span>

                            <strong>
                                {order.paymentMethod === "COD"
                                    ? "Cash on Delivery"
                                    : order.paymentMethod}
                            </strong>

                        </div>

                        <hr />

                        {/* Ordered Products */}

                        <h5 className="fw-bold mb-3">
                            Ordered Products
                        </h5>

                        {order.products.map((item) => {

                            const price = Math.round(
                                item.product.price * 85 *
                                (1 - item.product.discountPercentage / 100)
                            );

                            return (

                                <div
                                    key={item.product.id}
                                    className="d-flex align-items-center gap-3 mb-3"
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
                                            price * item.quantity
                                        ).toLocaleString("en-IN")}
                                    </strong>

                                </div>

                            );

                        })}

                        <hr />

                        {/* Delivery Address */}

                        <h5 className="fw-bold mb-3">
                            Delivery Address
                        </h5>

                        <p className="mb-1 fw-semibold">
                            {order.address.name}
                        </p>

                        <p className="text-muted mb-1">
                            {order.address.house}, {order.address.area}
                        </p>

                        <p className="text-muted mb-1">
                            {order.address.city}, {order.address.state}
                            {" - "}
                            {order.address.pincode}
                        </p>

                        <p className="text-muted">
                            Mobile: {order.address.mobile}
                        </p>

                        <hr />

                        {/* Total Amount */}

                        <div className="d-flex justify-content-between align-items-center">

                            <h5 className="fw-bold">
                                Total Amount
                            </h5>

                            <h4
                                className="fw-bold"
                                style={{ color: "#b84d83" }}
                            >
                                ₹{order.totalAmount.toLocaleString("en-IN")}
                            </h4>

                        </div>

                        {/* Buttons */}

                        <div className="d-flex flex-column flex-md-row gap-3 mt-4">

                            <button
                                className="btn text-white flex-fill"
                                style={{ backgroundColor: "#b84d83" }}
                                onClick={() => navigate("/products")}
                            >
                                <i className="fa-solid fa-bag-shopping me-2"></i>
                                Continue Shopping
                            </button>

                            <button
                                className="btn btn-outline-dark flex-fill"
                                onClick={() => navigate("/")}
                            >
                                Go to Home
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default OrderConfirmation;
