
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function NavBar() {

    const navigate = useNavigate();

    const [searchText, setSearchText] = useState("");

    const [loggedInUser, setLoggedInUser] = useState(() => {
        return JSON.parse(localStorage.getItem("loggedInUser"));
    });


    // Refresh login details when login/logout happens
    useEffect(() => {

        function updateUser() {

            setLoggedInUser(
                JSON.parse(localStorage.getItem("loggedInUser"))
            );

        }

        // Listen for login and logout updates
        window.addEventListener("storage", updateUser);
        window.addEventListener("authChanged", updateUser);

        return () => {

            window.removeEventListener("storage", updateUser);
            window.removeEventListener("authChanged", updateUser);

        };

    }, []);


    // Search products
    function handleSearch(e) {

        e.preventDefault();

        const value = searchText.trim();

        if (value) {

            navigate(`/products?search=${encodeURIComponent(value)}`);

        } else {

            navigate("/products");

        }

        setSearchText("");

    }


    // Logout customer
    function handleLogout() {

        localStorage.removeItem("loggedInUser");

        setLoggedInUser(null);

        window.dispatchEvent(new Event("authChanged"));

        alert("You have logged out successfully!");

        navigate("/");

    }


    return (

        <nav
            className="navbar navbar-expand-lg"
            style={{ backgroundColor: "#f5deec" }}
        >

            <div className="container-fluid">

                {/* Logo */}

                <Link className="navbar-brand" to="/">

                    <img
                        src="/GlamCart Beauty & Cosmetics Logo.png"
                        alt="GlamCart Logo"
                        width="200"
                        height="60"
                    />

                </Link>


                {/* Toggle Button */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >

                    <span className="navbar-toggler-icon"></span>

                </button>


                {/* Navbar Content */}

                <div
                    className="collapse navbar-collapse"
                    id="navbarSupportedContent"
                >

                    {/* Navigation Links */}

                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                        <li className="nav-item">

                            <Link className="nav-link active" to="/">
                                Home
                            </Link>

                        </li>


                        <li className="nav-item">

                            <Link className="nav-link" to="/products">
                                Shop
                            </Link>

                        </li>

                    </ul>


                    {/* Search */}

                    <form
                        className="d-flex me-lg-4 mb-3 mb-lg-0"
                        role="search"
                        onSubmit={handleSearch}
                    >

                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Search lipstick, serum, skincare..."
                            aria-label="Search"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />


                        <button
                            className="btn btn-dark"
                            type="submit"
                            aria-label="Search"
                        >

                            <i className="fa-solid fa-magnifying-glass"></i>

                        </button>

                    </form>


                    {/* Account, Wishlist and Cart */}

                    <ul className="navbar-nav flex-row align-items-center gap-3">


                        {/* My Account */}

                        <li className="nav-item dropdown">

                            <button
                                className="nav-link dropdown-toggle"
                                type="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >

                                <i className="fa-regular fa-user fs-5"></i>

                                <span className="ms-1">

                                    {loggedInUser
                                        ? loggedInUser.name
                                        : "My Account"}

                                </span>

                            </button>


                            <ul className="dropdown-menu dropdown-menu-end">

                                {loggedInUser ? (

                                    <>

                                        <li>

                                            <span className="dropdown-item-text fw-semibold">

                                                Welcome, {loggedInUser.name}

                                            </span>

                                        </li>


                                        <li>
                                            <hr className="dropdown-divider" />
                                        </li>


                                        {/* My Orders */}

                                        <li>

                                            <Link
                                                className="dropdown-item"
                                                to="/my-orders"
                                            >

                                                <i className="fa-solid fa-box me-2"></i>
                                                My Orders

                                            </Link>

                                        </li>


                                        {/* My Profile */}

                                        <li>

                                            <Link
                                                className="dropdown-item"
                                                to="/profile"
                                            >

                                                <i className="fa-regular fa-user me-2"></i>
                                                My Profile

                                            </Link>

                                        </li>


                                        <li>
                                            <hr className="dropdown-divider" />
                                        </li>


                                        {/* Logout */}

                                        <li>

                                            <button
                                                className="dropdown-item text-danger"
                                                onClick={handleLogout}
                                            >

                                                <i className="fa-solid fa-right-from-bracket me-2"></i>
                                                Logout

                                            </button>

                                        </li>

                                    </>

                                ) : (

                                    <>

                                        <li>

                                            <Link
                                                className="dropdown-item"
                                                to="/login"
                                            >

                                                <i className="fa-solid fa-right-to-bracket me-2"></i>
                                                Login

                                            </Link>

                                        </li>


                                        <li>

                                            <Link
                                                className="dropdown-item"
                                                to="/register"
                                            >

                                                <i className="fa-solid fa-user-plus me-2"></i>
                                                Register

                                            </Link>

                                        </li>

                                    </>

                                )}

                            </ul>

                        </li>


                        {/* Wishlist */}

                        <li className="nav-item">

                            <Link
                                className="nav-link"
                                to="/wishlist"
                                aria-label="Wishlist"
                                title="Wishlist"
                            >

                                <i className="fa-regular fa-heart fs-4"></i>

                            </Link>

                        </li>


                        {/* Cart */}

                        <li className="nav-item">

                            <Link
                                className="nav-link"
                                to="/cart"
                                aria-label="Shopping Cart"
                                title="Cart"
                            >

                                <i className="fa-solid fa-bag-shopping fs-4"></i>

                            </Link>

                        </li>


                    </ul>

                </div>

            </div>

        </nav>

    );

}

export default NavBar;
