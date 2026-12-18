
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: ""
    });

    function handleChange(e) {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (user.password !== user.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Get already registered users
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Check whether email already exists
        let existingUser = users.find(
            (u) => u.email === user.email
        );

        if (existingUser) {
            alert("Email already registered. Please Login!");
            return;
        }

        // Store user details
        let newUser = {
            name: user.name,
            email: user.email,
            mobile: user.mobile,
            password: user.password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful!");

        navigate("/login");
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                    <div className="card shadow p-4">

                        <h2 className="text-center mb-2">
                            Create Account
                        </h2>

                        <p className="text-center text-muted">
                            Join GlamCart and explore beauty products
                        </p>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    value={user.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    value={user.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Mobile Number</label>
                                <input
                                    type="tel"
                                    name="mobile"
                                    className="form-control"
                                    value={user.mobile}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    value={user.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Confirm Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    className="form-control"
                                    value={user.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn w-100 text-white"
                                style={{ backgroundColor: "#b84d83" }}
                            >
                                Create Account
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
