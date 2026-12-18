
import { Link } from "react-router-dom";

function Home() {

    return (
        <>

            {/* Hero Carousel */}

            <div id="homeCarousel" className="carousel slide" data-bs-ride="carousel">

                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="2"></button>
                </div>

                <div className="carousel-inner">

                    {/* First Banner */}
                    <div className="carousel-item active">
                        <img
                            src="https://img.freepik.com/premium-photo/cosmetics-web-banner-design_1281315-5083.jpg?w=996"
                            className="d-block w-100"
                            alt="Beauty products"
                            style={{ height: "400px", objectFit: "cover" }}
                        />

                        <div className="carousel-caption">
                            <h2 className="fw-bold">Discover Your Beauty</h2>
                            <p>Explore your favourite beauty essentials</p>

                            <Link to="/products" className="btn btn-dark">
                                Shop Now
                            </Link>
                        </div>
                    </div>

                    {/* Second Banner */}
                    <div className="carousel-item">
                        <img
                            src="https://img.freepik.com/free-vector/realistic-beauty-sale-banner-design_52683-92665.jpg"
                            className="d-block w-100"
                            alt="Makeup collection"
                            style={{ height: "400px", objectFit: "cover" }}
                        />

                        <div className="carousel-caption">
                            <h2 className="fw-bold">Beauty Begins Here</h2>
                            <p>Find products that make you feel beautiful</p>

                            <Link to="/products/makeup" className="btn btn-dark">
                                Explore Now
                            </Link>
                        </div>
                    </div>

                    {/* Third Banner */}
                    <div className="carousel-item">
                        <img
                            src="https://i.pinimg.com/736x/24/90/d8/2490d8e72a18674e96fd559285f382f1.jpg"
                            className="d-block w-100"
                            alt="Skincare collection"
                            style={{ height: "400px", objectFit: "cover" }}
                        />

                        <div className="carousel-caption">
                            <h2 className="fw-bold">Glow Every Day</h2>
                            <p>Your skincare journey starts here</p>

                            <Link to="/products/skincare" className="btn btn-dark">
                                Shop Beauty
                            </Link>
                        </div>
                    </div>

                </div>

                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#homeCarousel"
                    data-bs-slide="prev"
                >
                    <span className="carousel-control-prev-icon"></span>
                </button>

                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#homeCarousel"
                    data-bs-slide="next"
                >
                    <span className="carousel-control-next-icon"></span>
                </button>

            </div>

            {/* Shop By Categories */}

            <div className="container mt-5">

                <h2 className="text-center fw-bold mb-4">
                    Shop By Categories
                </h2>

                <div className="row g-4">

                    {/* Makeup */}
                    <div className="col-6 col-md-4 col-lg-3">
                        <div className="card border-0 shadow-sm h-100 text-center">

                            <img
                                src="https://img.freepik.com/premium-photo/cosmetics-makeup-products-table-beauty-salon_1026019-10305.jpg"
                                className="card-img-top"
                                alt="Makeup"
                                style={{ height: "180px", objectFit: "cover" }}
                            />

                            <div className="card-body">
                                <h5 className="card-title">Makeup</h5>

                                <Link to="/products/makeup" className="btn btn-outline-dark">
                                    Explore
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Skincare */}
                    <div className="col-6 col-md-4 col-lg-3">
                        <div className="card border-0 shadow-sm h-100 text-center">

                            <img
                                src="https://img.freepik.com/premium-psd/skin-care-product_841014-34463.jpg"
                                className="card-img-top"
                                alt="Skincare"
                                style={{ height: "180px", objectFit: "cover" }}
                            />

                            <div className="card-body">
                                <h5 className="card-title">Skincare</h5>

                                <Link to="/products/skincare" className="btn btn-outline-dark">
                                    Explore
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Fragrance */}
                    <div className="col-6 col-md-4 col-lg-3">
                        <div className="card border-0 shadow-sm h-100 text-center">

                            <img
                                src="https://modernbeautybd.com/wp-content/uploads/2026/01/fragnance-products-category-into-modernbeautybd.png"
                                className="card-img-top"
                                alt="Fragrance"
                                style={{ height: "180px", objectFit: "cover" }}
                            />

                            <div className="card-body">
                                <h5 className="card-title">Fragrance</h5>

                                <Link to="/products/fragrance" className="btn btn-outline-dark">
                                    Explore
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Haircare */}
                    <div className="col-6 col-md-4 col-lg-3">
                        <div className="card border-0 shadow-sm h-100 text-center">

                            <img
                                src="https://cdn.lovesavingsgroup.com/blog/10-lookfantastic-professional-hair-care-products.png"
                                className="card-img-top"
                                alt="Haircare"
                                style={{ height: "180px", objectFit: "cover" }}
                            />

                            <div className="card-body">
                                <h5 className="card-title">Haircare</h5>

                                <Link to="/products/haircare" className="btn btn-outline-dark">
                                    Explore
                                </Link>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

           
            

        </>
    );
}

export default Home;