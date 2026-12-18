
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const USD_TO_INR = 85;

function formatINR(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);
}

function getPrice(product) {
    return Math.round(
        Number(product.price || 0) *
        USD_TO_INR *
        (1 - Number(product.discountPercentage || 0) / 100)
    );
}

function ProductDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch product details
    useEffect(() => {

        async function fetchProduct() {

            try {

                const searches = [
                    "lipstick",
                    "face cream",
                    "sunscreen",
                    "shampoo",
                    "perfume",
                    "body lotion"
                ];

                // Fetch Makeup API
                const makeupResponse = await fetch(
                    "https://makeup-api.herokuapp.com/api/v1/products.json"
                );

                const makeupProducts = makeupResponse.ok
                    ? await makeupResponse.json()
                    : [];

                const makeupMatch = makeupProducts.find(
                    item => `makeup-${item.id}` === id
                );

                if (makeupMatch) {

                    const price = Number.parseFloat(makeupMatch.price);

                    setProduct({
                        id: `makeup-${makeupMatch.id}`,
                        title: makeupMatch.name || "Beauty Product",
                        description: makeupMatch.description || "Discover this beauty product from GlamCart.",
                        price: Number.isFinite(price) && price > 0 ? price : 8.99,
                        discountPercentage: 0,
                        rating: Number(makeupMatch.rating) || null,
                        thumbnail: makeupMatch.image_link || "",
                        brand: makeupMatch.brand || "Beauty Brand",
                        category: "makeup"
                    });

                    return;
                }

                // Fetch Open Beauty Facts products
                const results = await Promise.allSettled(
                    searches.map(async term => {

                        const params = new URLSearchParams({
                            search_terms: term,
                            search_simple: "1",
                            action: "process",
                            json: "1",
                            page_size: "100",
                            fields: "code,product_name,brands,categories,categories_tags,ingredients_text,image_front_url,image_front_small_url"
                        });

                        const response = await fetch(
                            `https://world.openbeautyfacts.org/cgi/search.pl?${params}`
                        );

                        if (!response.ok) {
                            throw new Error("API failed");
                        }

                        const data = await response.json();

                        return data.products || [];

                    })
                );

                let foundProduct = null;

                for (const result of results) {

                    if (result.status !== "fulfilled") continue;

                    const match = result.value.find(
                        item => `obf-${item.code}` === id
                    );

                    if (match) {
                        foundProduct = match;
                        break;
                    }
                }

                if (foundProduct) {

                    const productText = [
                        foundProduct.product_name || "",
                        foundProduct.categories || "",
                        ...(foundProduct.categories_tags || [])
                    ].join(" ").toLowerCase();

                    let category = "skincare";

                    if (/shampoo|conditioner|hair|scalp/.test(productText)) {
                        category = "haircare";
                    } else if (/perfume|fragrance|eau de|body mist|deodorant/.test(productText)) {
                        category = "fragrance";
                    } else if (/body lotion|body cream|body wash|hand cream/.test(productText)) {
                        category = "bodycare";
                    } else if (/lipstick|mascara|makeup|foundation|eyeshadow|eyeliner|blush/.test(productText)) {
                        category = "makeup";
                    }

                    const code = foundProduct.code || id;

                    const hash = String(code)
                        .split("")
                        .reduce(
                            (sum, char) => sum + char.charCodeAt(0),
                            0
                        );

                    const demoPrices = {
                        makeup: 8.99,
                        skincare: 11.99,
                        fragrance: 15.99,
                        haircare: 9.99,
                        bodycare: 10.99
                    };

                    setProduct({
                        id: `obf-${code}`,
                        title: foundProduct.product_name || "Beauty Product",
                        description: foundProduct.ingredients_text || foundProduct.categories || "Discover this beauty product from GlamCart.",
                        price: demoPrices[category] + (hash % 8),
                        discountPercentage: 0,
                        rating: null,
                        thumbnail: foundProduct.image_front_url || foundProduct.image_front_small_url || "",
                        brand: foundProduct.brands || "Beauty Brand",
                        category: category
                    });

                } else {

                    setError("Product not found. Please return to the products page.");

                }

            } catch (err) {

                console.error(err);
                setError("Unable to load product details. Please try again.");

            } finally {

                setLoading(false);

            }

        }

        fetchProduct();

    }, [id]);

    // Add product to cart
    function addProductToCart(selectedProduct) {

        let cart = JSON.parse(
            localStorage.getItem("cart")
        ) || [];

        const existingProduct = cart.find(
            item => item.product.id === selectedProduct.id
        );

        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({
                product: selectedProduct,
                quantity: 1
            });

        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    }

    // Check login
    function getLoggedInUser() {

        return JSON.parse(
            localStorage.getItem("loggedInUser")
        );

    }

    // Add to Cart
    function addToCart() {

        if (!product) return;

        const loggedInUser = getLoggedInUser();

        if (!loggedInUser) {

            localStorage.setItem(
                "pendingAction",
                JSON.stringify({
                    type: "cart",
                    product: product
                })
            );

            alert("Please login to add this product to cart.");

            navigate("/login");

            return;
        }

        addProductToCart(product);

        alert("Product added to cart!");

    }

    // Buy Now
    function buyNow() {

        if (!product) {
            alert("Product details are not available!");
            return;
        }

        const loggedInUser = getLoggedInUser();

        if (!loggedInUser) {

            localStorage.setItem(
                "pendingAction",
                JSON.stringify({
                    type: "buyNow",
                    product: product
                })
            );

            alert("Please login to continue.");

            navigate("/login");

            return;
        }

        // Add the selected product to cart
        addProductToCart(product);

        // Go to checkout
        navigate("/checkout");

    }

    // Add to Wishlist
    function addToWishlist() {

        if (!product) return;

        const loggedInUser = getLoggedInUser();

        if (!loggedInUser) {

            localStorage.setItem(
                "pendingAction",
                JSON.stringify({
                    type: "wishlist",
                    product: product
                })
            );

            alert("Please login to continue.");

            navigate("/login");

            return;
        }

        let wishlist = JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

        const exists = wishlist.some(
            item => item.id === product.id
        );

        if (exists) {

            wishlist = wishlist.filter(
                item => item.id !== product.id
            );

            alert("Removed from wishlist!");

        } else {

            wishlist.push(product);

            alert("Added to wishlist!");

        }

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

    }

    // Loading screen
    if (loading) {

        return (
            <div className="text-center py-5">

                <div className="spinner-border text-danger"></div>

                <p className="mt-3">
                    Loading product details...
                </p>

            </div>
        );

    }

    // Error screen
    if (error || !product) {

        return (
            <div className="container text-center py-5">

                <h4>
                    {error || "Product not found"}
                </h4>

                <button
                    className="btn text-white mt-3"
                    style={{ backgroundColor: "#b84d83" }}
                    onClick={() => navigate("/products")}
                >
                    Back to Products
                </button>

            </div>
        );

    }

    return (

        <div className="container py-5">

            <button
                className="btn btn-outline-secondary mb-4"
                onClick={() => navigate(-1)}
            >
                <i className="fa-solid fa-arrow-left me-2"></i>
                Back
            </button>

            <div className="row g-5">

                {/* Product Image */}
                <div className="col-md-6">

                    <div
                        className="bg-white border rounded-3 p-4 d-flex align-items-center justify-content-center"
                        style={{ minHeight: "450px" }}
                    >

                        <img
                            src={
                                product.thumbnail ||
                                "https://placehold.co/500x500/f5deec/b84d83?text=GlamCart"
                            }
                            alt={product.title}
                            className="img-fluid"
                            style={{
                                maxHeight: "420px",
                                objectFit: "contain"
                            }}
                            onError={e => {
                                e.currentTarget.src =
                                    "https://placehold.co/500x500/f5deec/b84d83?text=GlamCart";
                            }}
                        />

                    </div>

                </div>

                {/* Product Information */}
                <div className="col-md-6">

                    <small className="text-muted">
                        {product.brand}
                    </small>

                    <h2 className="fw-bold mt-2">
                        {product.title}
                    </h2>

                    <p className="text-muted text-capitalize">
                        Category: {product.category}
                    </p>

                    <div className="mb-3">

                        {product.rating ? (

                            <span className="badge bg-success">
                                ★ {product.rating}
                            </span>

                        ) : (

                            <span className="badge bg-secondary">
                                New Product
                            </span>

                        )}

                    </div>

                    <h3
                        className="fw-bold"
                        style={{ color: "#b84d83" }}
                    >
                        {formatINR(getPrice(product))}
                    </h3>

                    <p className="text-muted">
                        Inclusive of all applicable taxes.
                    </p>

                    <hr />

                    <h5 className="fw-bold">
                        Product Description
                    </h5>

                    <p className="text-secondary">
                        {product.description}
                    </p>

                    {/* Shopping Buttons */}
                    <div className="d-grid gap-3 mt-4">

                        <button
                            className="btn btn-lg text-white"
                            style={{ backgroundColor: "#b84d83" }}
                            onClick={addToCart}
                        >
                            <i className="fa-solid fa-cart-shopping me-2"></i>
                            Add to Cart
                        </button>

                        <button
                            className="btn btn-lg btn-outline-dark"
                            onClick={buyNow}
                        >
                            Buy Now
                        </button>

                        <button
                            className="btn btn-lg btn-outline-danger"
                            onClick={addToWishlist}
                        >
                            <i className="fa-regular fa-heart me-2"></i>
                            Add to Wishlist
                        </button>

                    </div>

                    <hr className="my-4" />

                    <p>
                        <i className="fa-solid fa-truck-fast me-2 text-success"></i>
                        Delivery details available at checkout.
                    </p>

                    <p>
                        <i className="fa-solid fa-shield-halved me-2 text-success"></i>
                        Shop with confidence at GlamCart.
                    </p>

                </div>

            </div>

        </div>

    );

}

export default ProductDetails;
