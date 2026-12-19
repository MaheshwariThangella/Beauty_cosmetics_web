
import { useEffect, useMemo, useState } from "react";
import {
    useNavigate,
    useParams,
    useSearchParams
} from "react-router-dom";

const USD_TO_INR = 85;

function getINRPrice(price) {
    return Math.round(Number(price || 0) * USD_TO_INR);
}

function getDiscountedINRPrice(product) {
    return Math.round(
        getINRPrice(product.price) *
        (1 - Number(product.discountPercentage || 0) / 100)
    );
}

const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);

// Demo prices for products without a retail price
function getDemoPrice(category, code) {
    const prices = {
        makeup: 8.99,
        skincare: 11.99,
        fragrance: 15.99,
        haircare: 9.99,
        bodycare: 10.99
    };

    const hash = String(code)
        .split("")
        .reduce((sum, char) => sum + char.charCodeAt(0), 0);

    return prices[category] + (hash % 8);
}

// Convert Makeup API product into our GlamCart format
function normalizeMakeupProduct(item, index) {
    const price = Number.parseFloat(item.price);

    return {
        id: `makeup-${item.id || index}`,
        title: item.name || "Beauty Product",
        description: item.description || "",
        price: Number.isFinite(price) && price > 0
            ? price
            : getDemoPrice("makeup", item.id || index),
        discountPercentage: 0,
        rating: Number(item.rating) || null,
        thumbnail: item.image_link || "",
        brand: item.brand || "Beauty Brand",
        category: "makeup",
        tags: [
            item.product_type,
            item.category,
            ...(item.tag_list || [])
        ].filter(Boolean)
    };
}

// Identify category of Open Beauty Facts products
function getBeautyCategory(item, term) {
    const text = [
        term,
        item.product_name || "",
        item.categories || "",
        ...(item.categories_tags || [])
    ].join(" ").toLowerCase();

    if (/shampoo|conditioner|hair|scalp/.test(text))
        return "haircare";

    if (/perfume|fragrance|eau de|body mist|deodorant/.test(text))
        return "fragrance";

    if (/body lotion|body cream|body wash|hand cream/.test(text))
        return "bodycare";

    if (/lipstick|mascara|makeup|foundation|eyeshadow|eyeliner|blush/.test(text))
        return "makeup";

    return "skincare";
}

// Convert Open Beauty Facts product into our GlamCart format
function normalizeBeautyProduct(item, term, index) {
    const category = getBeautyCategory(item, term);
    const code = item.code || `${term}-${index}`;

    return {
        id: `obf-${code}`,
        title: item.product_name || "Beauty Product",
        description: item.ingredients_text || item.categories || "",
        price: getDemoPrice(category, code),
        discountPercentage: 0,
        rating: null,
        thumbnail:
            item.image_front_url ||
            item.image_front_small_url ||
            "",
        brand: item.brands || "Beauty Brand",
        category: category,
        tags: [
            term,
            item.categories || "",
            ...(item.categories_tags || [])
        ].filter(Boolean)
    };
}

function Products() {
    const { category } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const searchQuery = searchParams.get("search") || "";

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [maxPrice, setMaxPrice] = useState(20000);

    const [wishlist, setWishlist] = useState(() =>
        JSON.parse(localStorage.getItem("wishlist")) || []
    );

    // Fetch products from multiple APIs
    useEffect(() => {
        let cancelled = false;

        async function getProducts() {
            setLoading(true);
            setError("");

            const beautySearches = [
                "lipstick",
                "face cream",
                "sunscreen",
                "shampoo",
                "perfume",
                "body lotion"
            ];

            try {
                // Makeup API
                const makeupPromise = fetch(
                    "https://makeup-api.herokuapp.com/api/v1/products.json"
                ).then(response => {
                    if (!response.ok) {
                        throw new Error("Makeup API failed");
                    }

                    return response.json();
                });

                // Open Beauty Facts API
                const beautyPromises = beautySearches.map(async term => {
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
                        throw new Error("Beauty API failed");
                    }

                    const data = await response.json();

                    return {
                        term,
                        products: data.products || []
                    };
                });

                // Allow one API to fail without losing the other
                const results = await Promise.allSettled([
                    makeupPromise,
                    ...beautyPromises
                ]);

                let allProducts = [];

                // Makeup products
                if (results[0].status === "fulfilled") {
                    const makeupProducts = results[0].value;

                    allProducts.push(
                        ...makeupProducts
                            .filter(item => item.name && item.image_link)
                            .map(normalizeMakeupProduct)
                    );
                }

                // Open Beauty Facts products
                results.slice(1).forEach(result => {
                    if (result.status !== "fulfilled") return;

                    const { term, products: items } = result.value;

                    const convertedProducts = items
                        .filter(item =>
                            item.product_name &&
                            (item.image_front_url || item.image_front_small_url)
                        )
                        .map((item, index) =>
                            normalizeBeautyProduct(item, term, index)
                        );

                    allProducts.push(...convertedProducts);
                });

                // Remove duplicate IDs
                const uniqueProducts = [
                    ...new Map(
                        allProducts.map(item => [item.id, item])
                    ).values()
                ];

                if (cancelled) return;

                if (uniqueProducts.length === 0) {
                    setError("No products could be loaded. Please try again.");
                } else {
                    setProducts(uniqueProducts);
                }

            } catch (err) {
                console.error(err);

                if (!cancelled) {
                    setError("Unable to load products. Please try again.");
                }

            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        getProducts();

        return () => {
            cancelled = true;
        };

    }, []);

    // Search, category filtering and price filtering
    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Category filtering
        if (category) {
            result = result.filter(
                product => product.category === category
            );
        }

        // Search filtering
        if (searchQuery.trim()) {
            const search = searchQuery.toLowerCase().trim();

            result = result.filter(product => {
                const text = [
                    product.title,
                    product.description,
                    product.brand,
                    product.category,
                    ...(product.tags || [])
                ].join(" ").toLowerCase();

                return text.includes(search);
            });
        }

        // Price filtering
        result = result.filter(
            product => getDiscountedINRPrice(product) <= maxPrice
        );

        return result;

    }, [products, category, searchQuery, maxPrice]);

    // Heading
    let heading = "All Beauty Products";

    if (category === "makeup") heading = "Makeup Products";
    if (category === "skincare") heading = "Skincare Products";
    if (category === "fragrance") heading = "Fragrance Products";
    if (category === "haircare") heading = "Haircare Products";
    if (category === "bodycare") heading = "Body Care Products";

    if (searchQuery) {
        heading = `Search Results for "${searchQuery}"`;
    }

    // Add product to cart
    function addProductToCart(product) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct = cart.find(
            item => item.product.id === product.id
        );

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                product: product,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // Shopping actions
    function handleShoppingAction(type, product) {
        const loggedInUser = JSON.parse(
            localStorage.getItem("loggedInUser")
        );

        if (!loggedInUser) {
            localStorage.setItem(
                "pendingAction",
                JSON.stringify({ type, product })
            );

            alert("Please login to continue shopping.");
            navigate("/login");
            return;
        }

        if (type === "cart") {
            addProductToCart(product);
            alert("Product added to cart!");
        }

        if (type === "buyNow") {
            addProductToCart(product);
            navigate("/checkout");
        }

        if (type === "wishlist") {
            let currentWishlist =
                JSON.parse(localStorage.getItem("wishlist")) || [];

            const exists = currentWishlist.some(
                item => item.id === product.id
            );

            const updatedWishlist = exists
                ? currentWishlist.filter(item => item.id !== product.id)
                : [...currentWishlist, product];

            localStorage.setItem(
                "wishlist",
                JSON.stringify(updatedWishlist)
            );

            setWishlist(updatedWishlist);

            alert(
                exists
                    ? "Removed from wishlist!"
                    : "Added to wishlist!"
            );
        }
    }

    return (
        <div className="container-fluid px-3 px-md-4 py-4">

            <h2 className="fw-bold mb-2">{heading}</h2>

            <p className="text-muted">
                Discover beauty products you'll love.
            </p>

            {!loading && !error && (
                <p className="small text-muted">
                    Total products loaded: {products.length}
                </p>
            )}

            {/* Loading */}
            {loading && (
                <div className="text-center py-5">
                    <div className="spinner-border text-danger"></div>
                    <p className="mt-3">
                        Loading beauty products...
                    </p>
                </div>
            )}

            {/* Error */}
            {error && !loading && (
                <div className="alert alert-danger">
                    {error}

                    <button
                        className="btn btn-outline-danger btn-sm ms-3"
                        onClick={() => window.location.reload()}
                    >
                        Try Again
                    </button>
                </div>
            )}

            {!loading && !error && (
                <div className="row">

                    {/* Filters */}
                    <div className="col-lg-2 mb-4">

                        <div className="card border-0 shadow-sm p-3">

                            <h5 className="fw-bold">Filters</h5>

                            <hr />

                            {/* Categories Dropdown */}
                            <h6 className="fw-bold mb-3">Categories</h6>

                            <div className="dropdown mb-3">
                                <button
                                    className="btn btn-outline-secondary dropdown-toggle w-100 text-start"
                                    type="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    {category
                                        ? ({
                                            makeup: "Makeup",
                                            skincare: "Skincare",
                                            fragrance: "Fragrance",
                                            haircare: "Haircare",
                                            bodycare: "Body Care"
                                        }[category] || "Select Category")
                                        : "All Products"}
                                </button>

                                <ul className="dropdown-menu w-100">

                                    <li>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => navigate("/products")}
                                        >
                                            All Products
                                        </button>
                                    </li>

                                    {[
                                        { label: "Makeup", value: "makeup" },
                                        { label: "Skincare", value: "skincare" },
                                        { label: "Fragrance", value: "fragrance" },
                                        { label: "Haircare", value: "haircare" },
                                        { label: "Body Care", value: "bodycare" }
                                    ].map(item => (
                                        <li key={item.value}>
                                            <button
                                                type="button"
                                                className="dropdown-item"
                                                onClick={() =>
                                                    navigate(`/products/${item.value}`)
                                                }
                                            >
                                                {item.label}
                                            </button>
                                        </li>
                                    ))}

                                </ul>
                            </div>

                            <hr />

                            {/* Price Filter */}
                            <h6 className="fw-bold mb-3">Price</h6>

                            <div className="form-check mb-2">
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="price"
                                    id="allPrices"
                                    checked={maxPrice === 20000}
                                    onChange={() => setMaxPrice(20000)}
                                />

                                <label className="form-check-label" htmlFor="allPrices">
                                    All Prices
                                </label>
                            </div>

                            <div className="form-check mb-2">
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="price"
                                    id="under500"
                                    checked={maxPrice === 500}
                                    onChange={() => setMaxPrice(500)}
                                />

                                <label className="form-check-label" htmlFor="under500">
                                    Under ₹500
                                </label>
                            </div>

                            <div className="form-check mb-2">
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="price"
                                    id="under1000"
                                    checked={maxPrice === 1000}
                                    onChange={() => setMaxPrice(1000)}
                                />

                                <label className="form-check-label" htmlFor="under1000">
                                    Under ₹1,000
                                </label>
                            </div>

                            <div className="form-check mb-2">
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="price"
                                    id="under2000"
                                    checked={maxPrice === 2000}
                                    onChange={() => setMaxPrice(2000)}
                                />

                                <label className="form-check-label" htmlFor="under2000">
                                    Under ₹2,000
                                </label>
                            </div>

                            <div className="form-check mb-2">
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="price"
                                    id="under5000"
                                    checked={maxPrice === 5000}
                                    onChange={() => setMaxPrice(5000)}
                                />

                                <label className="form-check-label" htmlFor="under5000">
                                    Under ₹5,000
                                </label>
                            </div>

                            <hr />

                            {/* Clear Filters */}
                            <button
                                className="btn btn-outline-secondary btn-sm"
                                onClick={() => {
                                    setMaxPrice(20000);
                                }}
                            >
                                Clear Filters
                            </button>

                        </div>

                    </div>

                    {/* Products */}
                    <div className="col-lg-10">

                        <div className="d-flex align-items-center mb-4">

                            <p className="text-muted mb-0">
                                Showing {filteredProducts.length} products
                            </p>

                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-5">
                                <h4>No products found!</h4>
                                <p>Try changing your search or filters.</p>
                            </div>
                        )}

                        <div className="row g-3 g-md-4">

                            {filteredProducts.map(product => {

                                const discountedPrice =
                                    getDiscountedINRPrice(product);

                                const isWishlisted = wishlist.some(
                                    item => item.id === product.id
                                );

                                return (
                                    <div
                                        className="col-6 col-md-4 col-xl-3"
                                        key={product.id}
                                    >

                                        <div className="card h-100 border-0 shadow-sm">

                                            <div
                                                className="position-relative bg-white"
                                                style={{ height: "220px" }}
                                            >

                                                {/* Click image to open product details */}
                                                <img
                                                    src={
                                                        product.thumbnail ||
                                                        "https://placehold.co/400x400/f5deec/b84d83?text=GlamCart"
                                                    }
                                                    alt={product.title}
                                                    className="w-100 h-100 p-3"
                                                    style={{
                                                        objectFit: "contain",
                                                        cursor: "pointer"
                                                    }}
                                                    loading="lazy"
                                                    onClick={() =>
                                                        navigate(`/product/${product.id}`)
                                                    }
                                                    onError={e => {
                                                        e.currentTarget.src =
                                                            "https://placehold.co/400x400/f5deec/b84d83?text=GlamCart";
                                                    }}
                                                />

                                                <button
                                                    className="btn btn-light rounded-circle position-absolute top-0 end-0 m-2"
                                                    onClick={() =>
                                                        handleShoppingAction("wishlist", product)
                                                    }
                                                >
                                                    <i className={
                                                        isWishlisted
                                                            ? "fa-solid fa-heart text-danger"
                                                            : "fa-regular fa-heart"
                                                    }></i>
                                                </button>

                                            </div>

                                            <div className="card-body d-flex flex-column">

                                                <small className="text-muted">
                                                    {product.brand}
                                                </small>

                                                <h6
                                                    className="fw-semibold mt-1"
                                                    style={{ cursor: "pointer" }}
                                                    onClick={() =>
                                                        navigate(`/product/${product.id}`)
                                                    }
                                                >
                                                    {product.title}
                                                </h6>

                                                <div className="mb-2">
                                                    {product.rating
                                                        ? <span className="badge bg-success">★ {product.rating}</span>
                                                        : <span className="badge bg-secondary">New</span>
                                                    }
                                                </div>

                                                <div className="mb-2">

                                                    <strong>
                                                        {formatINR(discountedPrice)}
                                                    </strong>

                                                    {product.discountPercentage > 0 && (
                                                        <del className="text-muted small ms-2">
                                                            {formatINR(
                                                                getINRPrice(product.price)
                                                            )}
                                                        </del>
                                                    )}

                                                </div>

                                                <button
                                                    className="btn btn-sm text-white mt-auto mb-2"
                                                    style={{ backgroundColor: "#b84d83" }}
                                                    onClick={() =>
                                                        handleShoppingAction("cart", product)
                                                    }
                                                >
                                                    Add to Cart
                                                </button>

                                                <button
                                                    className="btn btn-sm btn-outline-dark"
                                                    onClick={() =>
                                                        handleShoppingAction("buyNow", product)
                                                    }
                                                >
                                                    Buy Now
                                                </button>

                                            </div>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Products;
