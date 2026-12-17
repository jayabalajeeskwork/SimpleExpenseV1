import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../components/api/authAPI";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await registerUser(user);

            if (response.data === "Registration successful") {
                alert(response.data);
                navigate("/login");
            } else {
                alert(response.data);
            }

        } catch (error) {
            console.log(error);
            alert("Registration failed");
        }
    };

    return (
        <div>
            <h2>Register</h2>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={user.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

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
                    minLength={8}
                    required
                />

                <br /><br />

                <button type="submit">Register</button>

            </form>

            <p>
                Already have an account?
                <Link to="/login"> Login</Link>
            </p>
        </div>
    );
}

export default Register;