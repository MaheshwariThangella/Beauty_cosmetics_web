
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-dark text-white pt-5 pb-3 mt-5">

            <div className="container">

                <div className="row">

                    {/* Brand Section */}
                    <div className="col-lg-4 col-md-6 mb-4">

                        <h3 className="fw-bold" style={{ color: "#e88ab5" }}>
                            <i className="fa-solid fa-bag-shopping me-2"></i>
                            GlamCart
                        </h3>

                        <p className="text-light">
                            Your beauty, your style, your confidence.
                            Discover makeup, skincare, haircare and
                            fragrances at GlamCart.
                        </p>

                        {/* Social Media */}
                        <div className="d-flex gap-3 fs-4">

                            <a href="https://www.instagram.com/"
                                className="text-white"
                                target="_blank"
                                rel="noreferrer">
                                <i className="fa-brands fa-instagram"></i>
                            </a>

                            <a href="https://www.facebook.com/"
                                className="text-white"
                                target="_blank"
                                rel="noreferrer">
                                <i className="fa-brands fa-facebook"></i>
                            </a>

                            <a href="https://www.youtube.com/"
                                className="text-white"
                                target="_blank"
                                rel="noreferrer">
                                <i className="fa-brands fa-youtube"></i>
                            </a>

                            <a href="https://www.pinterest.com/"
                                className="text-white"
                                target="_blank"
                                rel="noreferrer">
                                <i className="fa-brands fa-pinterest"></i>
                            </a>

                        </div>

                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6 mb-4">

                        <h5 className="fw-bold mb-3">Quick Links</h5>

                        <ul className="list-unstyled">

                            <li className="mb-2">
                                <Link to="/" className="text-light text-decoration-none">
                                    Home
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/products" className="text-light text-decoration-none">
                                    All Products
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/wishlist" className="text-light text-decoration-none">
                                    Wishlist
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/cart" className="text-light text-decoration-none">
                                    My Cart
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/my-orders" className="text-light text-decoration-none">
                                    My Orders
                                </Link>
                            </li>

                        </ul>

                    </div>

                    {/* Categories */}
                    <div className="col-lg-3 col-md-6 mb-4">

                        <h5 className="fw-bold mb-3">Categories</h5>

                        <ul className="list-unstyled">

                            <li className="mb-2">
                                <Link to="/products/makeup" className="text-light text-decoration-none">
                                    Makeup
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/products/skincare" className="text-light text-decoration-none">
                                    Skincare
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/products/haircare" className="text-light text-decoration-none">
                                    Haircare
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/products/fragrance" className="text-light text-decoration-none">
                                    Fragrance
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/products/bodycare" className="text-light text-decoration-none">
                                    Body Care
                                </Link>
                            </li>

                        </ul>

                    </div>

                    {/* Contact Section */}
                    <div className="col-lg-3 col-md-6 mb-4">

                        <h5 className="fw-bold mb-3">Contact Us</h5>

                        <p>
                            <i className="fa-solid fa-envelope me-2"
                                style={{ color: "#e88ab5" }}></i>
                            support@glamcart.com
                        </p>

                        <p>
                            <i className="fa-solid fa-phone me-2"
                                style={{ color: "#e88ab5" }}></i>
                            +91 6303878257
                        </p>

                        <p>
                            <i className="fa-solid fa-location-dot me-2"
                                style={{ color: "#e88ab5" }}></i>
                            Karimnagar, India
                        </p>

                    </div>

                </div>

                <hr className="border-secondary" />

                {/* Customer Support and Shopping Benefits */}
                <div className="row align-items-center text-center">

                    <div className="col-md-6 mb-3">

                        <p className="mb-2 fw-bold">Customer Support</p>

                        <span className="me-3">
                            <i className="fa-solid fa-headset me-2"
                                style={{ color: "#e88ab5" }}></i>
                            We're Here to Help
                        </span>

                        <span>
                            <i className="fa-solid fa-envelope me-2"
                                style={{ color: "#e88ab5" }}></i>
                            Email Support
                        </span>

                    </div>

                    <div className="col-md-6 mb-3">

                        <p className="mb-2 fw-bold">Shop with Confidence</p>

                        <span className="me-3">
                            <i className="fa-solid fa-shield-halved me-1"
                                style={{ color: "#e88ab5" }}></i>
                            Trusted Products
                        </span>

                        <span>
                            <i className="fa-solid fa-truck-fast me-1"
                                style={{ color: "#e88ab5" }}></i>
                            Easy Delivery
                        </span>

                    </div>

                </div>

                <hr className="border-secondary" />

                {/* Copyright */}
                <div className="text-center">

                    <p className="mb-1">
                        © {new Date().getFullYear()} GlamCart. All Rights Reserved.
                    </p>

                    <small className="text-secondary">
                        Beauty & Cosmetics Online Shopping
                    </small>

                </div>

            </div>

        </footer>
    );
}

export default Footer;
