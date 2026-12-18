
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Wishlist() {

    const navigate = useNavigate();

    // Get wishlist products from localStorage
    const [wishlist, setWishlist] = useState(() =>
        JSON.parse(localStorage.getItem("wishlist")) || []
    );


    // Convert product price into demo INR price
    function getPrice(product) {

        const originalPrice = product.price * 85;

        const discountedPrice =
            originalPrice *
            (1 - product.discountPercentage / 100);

        return Math.round(discountedPrice);

    }


    // Update wishlist
    function updateWishlist(updatedWishlist) {

        setWishlist(updatedWishlist);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(updatedWishlist)
        );

    }


    // Remove product from wishlist
    function removeProduct(productId) {

        const updatedWishlist = wishlist.filter(
            (product) => product.id !== productId
        );

        updateWishlist(updatedWishlist);

    }


    // Add wishlist product to cart
    function moveToCart(product) {

        const loggedInUser = JSON.parse(
            localStorage.getItem("loggedInUser")
        );

        // Ask customer to login
        if (!loggedInUser) {

            localStorage.setItem(
                "pendingAction",
                JSON.stringify({
                    type: "cart",
                    product: product
                })
            );

            alert("Please login to add this product to your cart.");

            navigate("/login");
            return;

        }


        // Get existing cart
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


        // Remove product from wishlist
        const updatedWishlist = wishlist.filter(
            (item) => item.id !== product.id
        );

        updateWishlist(updatedWishlist);


        alert("Product moved to cart successfully!");

        navigate("/cart");

    }


    // Empty Wishlist
    if (wishlist.length === 0) {

        return (

            <div className="container text-center py-5">

                <i
                    className="fa-regular fa-heart mb-3"
                    style={{
                        fontSize: "65px",
                        color: "#b84d83"
                    }}
                ></i>

                <h2 className="fw-bold">
                    Your Wishlist is Empty!
                </h2>

                <p className="text-muted">
                    Save your favourite beauty products here.
                </p>

                <button
                    className="btn text-white mt-3"
                    style={{ backgroundColor: "#b84d83" }}
                    onClick={() => navigate("/products")}
                >
                    Explore Products
                </button>

            </div>

        );

    }


    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-2">
                My Wishlist
            </h2>

            <p className="text-muted mb-4">
                You have {wishlist.length} favourite products.
            </p>


            <div className="row g-3 g-md-4">

                {wishlist.map((product) => (

                    <div
                        className="col-6 col-md-4 col-lg-3"
                        key={product.id}
                    >

                        <div className="card h-100 border-0 shadow-sm">

                            {/* Product Image */}

                            <div
                                className="position-relative bg-white"
                                style={{ height: "210px" }}
                            >

                                <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    className="w-100 h-100 p-3"
                                    style={{ objectFit: "contain" }}
                                />

                                <button
                                    className="btn btn-light rounded-circle position-absolute top-0 end-0 m-2 shadow-sm"
                                    onClick={() =>
                                        removeProduct(product.id)
                                    }
                                    aria-label="Remove from wishlist"
                                >
                                    <i className="fa-solid fa-heart text-danger"></i>
                                </button>

                            </div>


                            {/* Product Details */}

                            <div className="card-body d-flex flex-column">

                                <small className="text-muted">
                                    {product.brand || "GlamCart Beauty"}
                                </small>

                                <h6 className="fw-semibold mt-1">
                                    {product.title}
                                </h6>

                                <h5
                                    className="fw-bold my-2"
                                    style={{ color: "#b84d83" }}
                                >
                                    ₹{getPrice(product).toLocaleString("en-IN")}
                                </h5>


                                {/* Move to Cart */}

                                <button
                                    className="btn text-white btn-sm mt-auto"
                                    style={{ backgroundColor: "#b84d83" }}
                                    onClick={() => moveToCart(product)}
                                >
                                    <i className="fa-solid fa-cart-shopping me-2"></i>
                                    Add to Cart
                                </button>


                                {/* Remove Button */}

                                <button
                                    className="btn btn-outline-danger btn-sm mt-2"
                                    onClick={() =>
                                        removeProduct(product.id)
                                    }
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Wishlist;
