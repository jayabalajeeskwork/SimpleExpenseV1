import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../components/api/authAPI";

function Login() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await loginUser(user);

            if (response.data === "Login successful") {
                localStorage.setItem("email", user.email);
                navigate("/dashboard");
            } else {
                alert(response.data);
            }

        } catch (error) {
            console.log(error);
            alert("Login failed");
        }
    };

    return (
        <div>
            <h2>Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={user.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={user.password}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">Login</button>

            </form>

            <p>
                Don't have an account?
                <Link to="/register"> Register</Link>
            </p>
        </div>
    );
}

export default Login;